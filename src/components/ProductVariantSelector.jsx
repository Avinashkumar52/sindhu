import React, { useEffect, useMemo, useState } from 'react';
import { AlertCircle } from 'lucide-react';
import {
  extractProductVariantSchema,
  getInitialSelections,
  getMissingRequiredGroups,
  resolveProductWithSelections,
} from '../utils/variantEngine';

/**
 * Reusable hook managing variant state, gallery synchronization,
 * compatibility validation, and resolved cart metadata for any product.
 */
export function useProductVariantState(
  product,
  { preferDefaults = false, initialSelections = null } = {}
) {
  const schema = useMemo(() => extractProductVariantSchema(product), [product]);
  const [selections, setSelections] = useState(() => ({
    ...getInitialSelections(product, schema, { preferDefaults }),
    ...(initialSelections || {}),
  }));
  const [showValidation, setShowValidation] = useState(false);

  // Reset cleanly when product identity changes
  useEffect(() => {
    setSelections({
      ...getInitialSelections(product, schema, { preferDefaults }),
      ...(initialSelections || {}),
    });
    setShowValidation(false);
  }, [product?.id, schema, preferDefaults, initialSelections]);

  const handleSelectChange = (groupKey, value) => {
    setSelections((prev) => {
      const next = { ...prev };
      // Allow toggling off a non-single option only if user explicitly re-clicks? Keeping deterministic set:
      next[groupKey] = value;

      // Clear downstream selections that became incompatible under the new choice
      if (schema.checkDisabled) {
        for (const g of schema.groups) {
          if (g.key === groupKey) continue;
          const curVal = next[g.key];
          if (curVal && schema.checkDisabled(g.key, curVal, next)) {
            delete next[g.key];
          }
        }
      }
      return next;
    });
    setShowValidation(false);
  };

  const resolved = useMemo(
    () => resolveProductWithSelections(product, schema, selections),
    [product, schema, selections]
  );

  const missingGroups = useMemo(
    () => getMissingRequiredGroups(schema, selections),
    [schema, selections]
  );

  const isSelectionComplete = missingGroups.length === 0;

  const validateAndMark = () => {
    if (!isSelectionComplete) {
      setShowValidation(true);
      return false;
    }
    setShowValidation(false);
    return true;
  };

  return {
    schema,
    selections,
    handleSelectChange,
    resolved,
    missingGroups,
    isSelectionComplete,
    showValidation,
    setShowValidation,
    validateAndMark,
  };
}

/**
 * Reusable Dynamic Product Variant Selector
 * Renders colour swatches, selectable pills, and dropdowns driven purely by catalog attributes.
 */
export function ProductVariantSelector({
  product,
  schema: externalSchema,
  selections = {},
  resolved: externalResolved = null,
  onChange,
  showValidation = false,
  compact = false,
}) {
  const schema = useMemo(
    () => externalSchema || extractProductVariantSchema(product),
    [externalSchema, product]
  );

  const resolved = useMemo(
    () => externalResolved || resolveProductWithSelections(product, schema, selections),
    [externalResolved, product, schema, selections]
  );

  if (!schema.groups.length) return null;

  return (
    <div className={`variant-selector-stack ${compact ? 'is-compact' : ''}`}>
      {schema.groups.map((group) => {
        const selectedVal = selections[group.key] || '';
        const selectedOpt = group.options.find((o) => o.value === selectedVal);
        const isMissing = showValidation && group.options.length > 1 && !selectedVal;
        const isSingleFixed = group.options.length === 1;
        const useDropdown =
          (compact && group.displayType === 'select') || group.options.length > 24;

        return (
          <div
            key={group.key}
            className={`variant-group ${isMissing ? 'is-missing' : ''}`}
          >
            <div className="variant-group-header">
              <span className="variant-group-label">
                {compact ? group.label : `Select ${group.label}`}
                {compact && group.options.length > 1 && <span className="variant-req-star"> *</span>}
              </span>
              {compact && selectedOpt ? (
                <span className="variant-selected-readout">{selectedOpt.summaryLabel || selectedOpt.label}</span>
              ) : (
                !isSingleFixed && !selectedOpt && (
                  <span className={`variant-pending-hint ${isMissing ? 'is-error' : ''}`}>
                    {isMissing ? 'Required' : compact ? 'Select' : ''}
                  </span>
                )
              )}
            </div>

            {/* Swatch Buttons (Cable colours, Fan finishes, Modular frames) */}
            {group.displayType === 'swatch' ? (
              <div className="variant-swatch-row" role="radiogroup" aria-label={group.label}>
                {group.options.map((opt) => {
                  const disabledReason = schema.checkDisabled
                    ? schema.checkDisabled(group.key, opt.value, selections)
                    : null;
                  const isDisabled = Boolean(disabledReason);
                  const isSelected = selectedVal === opt.value;
                  const hasHex = Boolean(opt.swatchHex);

                  if (hasHex && compact) {
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        disabled={isDisabled}
                        title={disabledReason || opt.tooltip || `${group.label}: ${opt.label}`}
                        aria-label={`${opt.label}${isDisabled ? ` (${disabledReason})` : ''}`}
                        className={`variant-swatch-dot ${isSelected ? 'active' : ''} ${
                          isDisabled ? 'disabled' : ''
                        }`}
                        style={{ background: opt.swatchHex }}
                        onClick={() => !isDisabled && onChange(group.key, opt.value)}
                      />
                    );
                  }

                  return (
                    <button
                      key={opt.value}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      disabled={isDisabled}
                      title={disabledReason || opt.sublabel || opt.tooltip || opt.label}
                      className={`variant-pill-btn has-swatch ${isSelected ? 'active' : ''} ${
                        isDisabled ? 'disabled' : ''
                      }`}
                      onClick={() => !isDisabled && onChange(group.key, opt.value)}
                    >
                      {hasHex && (
                        <span
                          className="variant-inline-dot"
                          style={{ background: opt.swatchHex }}
                          aria-hidden="true"
                        />
                      )}
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            ) : useDropdown ? (
              /* Compact Dropdown ONLY on dense grid cards or >24 option sets */
              <select
                value={selectedVal}
                aria-label={`Select ${group.label}`}
                className={`variant-select-control ${isMissing ? 'is-error' : ''}`}
                onChange={(e) => onChange(group.key, e.target.value)}
              >
                {group.options.length > 1 && (
                  <option value="">Choose {group.label}...</option>
                )}
                {group.options.map((opt) => {
                  const disabledReason = schema.checkDisabled
                    ? schema.checkDisabled(group.key, opt.value, selections)
                    : null;
                  return (
                    <option
                      key={opt.value}
                      value={opt.value}
                      disabled={Boolean(disabledReason)}
                    >
                      {opt.label}
                      {opt.modelOverride ? ` (${opt.modelOverride})` : ''}
                      {disabledReason ? ` — ${disabledReason}` : ''}
                    </option>
                  );
                })}
              </select>
            ) : (
              /* Sleek Wrapped Pill Buttons */
              <div className="variant-pills-row" role="radiogroup" aria-label={group.label}>
                {group.options.map((opt) => {
                  const disabledReason = schema.checkDisabled
                    ? schema.checkDisabled(group.key, opt.value, selections)
                    : null;
                  const isDisabled = Boolean(disabledReason);
                  const isSelected = selectedVal === opt.value;

                  return (
                    <button
                      key={opt.value}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      disabled={isDisabled}
                      title={disabledReason || opt.sublabel || opt.tooltip || opt.label}
                      className={`variant-pill-btn ${isSelected ? 'active' : ''} ${
                        isDisabled ? 'disabled' : ''
                      }`}
                      onClick={() => !isDisabled && onChange(group.key, opt.value)}
                    >
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Dynamic sub-spec readout for chosen option (full mode only, e.g., KEI ERP & strand gauge) */}
            {!compact && selectedOpt?.sublabel && (
              <div className="variant-option-subinfo">{selectedOpt.sublabel}</div>
            )}

            {isMissing && (
              <div className="variant-error-msg" role="alert">
                <AlertCircle size={12} />
                <span>Please select {group.label}</span>
              </div>
            )}
          </div>
        );
      })}

      {!compact && (
        <>
          <div className="variant-summary-divider" />
          <div className="variant-summary-footer">
            <span className="variant-summary-label">Selected variant</span>
            <span className="variant-summary-value">
              {resolved.compactSummary || 'Please select options above'}
            </span>
          </div>
        </>
      )}
    </div>
  );
}
