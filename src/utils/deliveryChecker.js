/**
 * Store Location & 100 km Free Delivery Distance Checker
 * Reference showroom: Sindhu Electricals and Smart Home Solutions,
 * 5-19/1, ANASURYA COMPLEX, WARANGAL X ROAD, near Central Bank, Khammam, Telangana 507003
 */

export const SHOP_COORDS = {
  lat: 17.2437,
  lon: 80.1079,
  address:
    '5-19/1, ANASURYA COMPLEX, WARANGAL X ROAD, near Central Bank, Khammam, Telangana 507003',
};

export const FREE_DELIVERY_RADIUS_KM = 100;

const ROAD_FACTOR = 1.18;

const KNOWN_PLACES = [
  // Khammam City & Nearby Mandals (<= 100 km)
  { keys: ['khammam', 'warangal x road', 'anasurya', '507001', '507002', '507003'], name: 'Khammam', lat: 17.2473, lon: 80.1514, directKm: 3 },
  { keys: ['kusumanchi', '507159'], name: 'Kusumanchi, Khammam', lat: 17.2116, lon: 79.9631 },
  { keys: ['nelakondapalli', '507160'], name: 'Nelakondapalli, Khammam', lat: 17.1189, lon: 79.9756 },
  { keys: ['chintakani', '507208'], name: 'Chintakani, Khammam', lat: 17.1520, lon: 80.2210 },
  { keys: ['konijerla', '507305'], name: 'Konijerla, Khammam', lat: 17.1930, lon: 80.2890 },
  { keys: ['wyra', '507165', '507163'], name: 'Wyra, Khammam', lat: 17.1932, lon: 80.3510 },
  { keys: ['bonakal', '507204'], name: 'Bonakal, Khammam', lat: 16.9930, lon: 80.3420 },
  { keys: ['madhira', '507203'], name: 'Madhira, Khammam', lat: 16.9212, lon: 80.3694 },
  { keys: ['tallada', '507167'], name: 'Tallada, Khammam', lat: 17.2240, lon: 80.4270 },
  { keys: ['enkoor', '507168'], name: 'Enkoor, Khammam', lat: 17.3260, lon: 80.4520 },
  { keys: ['julurpadu', '507166'], name: 'Julurpadu, Bhadradri Kothagudem', lat: 17.3580, lon: 80.4910 },
  { keys: ['kamepalli', '507182'], name: 'Kamepalli, Khammam', lat: 17.3920, lon: 80.2640 },
  { keys: ['thirumalayapalem', 'tirumalayapalem', '507163'], name: 'Thirumalayapalem, Khammam', lat: 17.3750, lon: 80.0250 },
  { keys: ['dornakal', '506381'], name: 'Dornakal, Mahabubabad', lat: 17.4440, lon: 80.1490 },
  { keys: ['garla', '507210'], name: 'Garla, Mahabubabad', lat: 17.4880, lon: 80.2210 },
  { keys: ['singareni', 'karepalli', '507122'], name: 'Karepalli / Singareni', lat: 17.4690, lon: 80.2890 },
  { keys: ['yellandu', '507123'], name: 'Yellandu, Bhadradri Kothagudem', lat: 17.5960, lon: 80.3245 },
  { keys: ['mahabubabad', 'maripeda', '506101'], name: 'Mahabubabad', lat: 17.6001, lon: 80.0020 },
  { keys: ['thorrur', '506163'], name: 'Thorrur, Mahabubabad', lat: 17.5620, lon: 79.6620 },
  { keys: ['kodad', '508206'], name: 'Kodad, Suryapet', lat: 16.9963, lon: 79.9647 },
  { keys: ['huzurnagar', '508204'], name: 'Huzurnagar, Suryapet', lat: 16.8970, lon: 79.8780 },
  { keys: ['suryapet', '508213'], name: 'Suryapet', lat: 17.1405, lon: 79.6203 },
  { keys: ['jaggayyapeta', 'jaggaiahpet', '521175'], name: 'Jaggayyapeta', lat: 16.8920, lon: 80.0976 },
  { keys: ['nandigama', '521185'], name: 'Nandigama', lat: 16.7740, lon: 80.2840 },
  { keys: ['penuballi', '507302'], name: 'Penuballi, Khammam', lat: 17.1820, lon: 80.6650 },
  { keys: ['vemsoor', '507164'], name: 'Vemsoor, Khammam', lat: 17.0720, lon: 80.5880 },
  { keys: ['kalluru', 'kallur', '507209'], name: 'Kalluru, Khammam', lat: 17.2060, lon: 80.5560 },
  { keys: ['kothagudem', '507101'], name: 'Kothagudem', lat: 17.5513, lon: 80.6197 },
  { keys: ['palvancha', 'paloncha', '507115'], name: 'Palvancha', lat: 17.5967, lon: 80.6805 },
  { keys: ['sathupalli', 'sathupally', '507303'], name: 'Sathupalli, Khammam', lat: 17.2121, lon: 80.8229 },
  { keys: ['tiruvuru', '521235'], name: 'Tiruvuru', lat: 17.1112, lon: 80.6063 },
  { keys: ['miryalaguda', 'miryalguda', '508207'], name: 'Miryalaguda', lat: 16.8726, lon: 79.5665 },

  // Major Cities / Towns Beyond 100 km (> 100 km)
  { keys: ['bhadrachalam', '507111'], name: 'Bhadrachalam', lat: 17.6688, lon: 80.8936 },
  { keys: ['manuguru', '507117'], name: 'Manuguru', lat: 17.9260, lon: 80.8210 },
  { keys: ['warangal', 'kazipet', '506002', '506003'], name: 'Warangal', lat: 17.9689, lon: 79.5941 },
  { keys: ['hanamkonda', 'hanumakonda', '506001'], name: 'Hanamkonda', lat: 18.0001, lon: 79.5603 },
  { keys: ['nalgonda', '508001'], name: 'Nalgonda', lat: 17.0575, lon: 79.2684 },
  { keys: ['vijayawada', '520001', '520002', '520010'], name: 'Vijayawada', lat: 16.5062, lon: 80.6480 },
  { keys: ['eluru', '534001'], name: 'Eluru', lat: 16.7107, lon: 81.0952 },
  { keys: ['guntur', '522001', '522002'], name: 'Guntur', lat: 16.3067, lon: 80.4365 },
  { keys: ['hyderabad', 'secunderabad', 'kukkatpally', 'kukatpally', 'madhapur', 'gachibowli', 'lb nagar', 'uppal', '500001', '500003', '500032', '500072', '500081'], name: 'Hyderabad', lat: 17.3850, lon: 78.4867 },
  { keys: ['karimnagar', '505001'], name: 'Karimnagar', lat: 18.4386, lon: 79.1288 },
  { keys: ['rajahmundry', 'rajamahendravaram', '533101'], name: 'Rajahmundry', lat: 17.0005, lon: 81.8040 },
  { keys: ['nizamabad', '503001'], name: 'Nizamabad', lat: 18.6725, lon: 78.0941 },
  { keys: ['adilabad', '504001'], name: 'Adilabad', lat: 19.6641, lon: 78.5320 },
  { keys: ['visakhapatnam', 'vizag', '530001'], name: 'Visakhapatnam', lat: 17.6868, lon: 83.2185 },
  { keys: ['tirupati', '517501'], name: 'Tirupati', lat: 13.6288, lon: 79.4192 },
  { keys: ['bengaluru', 'bangalore', '560001'], name: 'Bengaluru', lat: 12.9716, lon: 77.5946 },
  { keys: ['chennai', '600001'], name: 'Chennai', lat: 13.0827, lon: 80.2707 },
  { keys: ['mumbai', '400001'], name: 'Mumbai', lat: 19.0760, lon: 72.8777 },
  { keys: ['pune', '411001'], name: 'Pune', lat: 18.5204, lon: 73.8567 },
  { keys: ['delhi', 'new delhi', '110001'], name: 'New Delhi', lat: 28.6139, lon: 77.2090 },
];

export function haversineDistanceKm(lat1, lon1, lat2, lon2) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function formatResultFromKm(placeName, estimatedKm) {
  const km = Math.max(1, Math.round(estimatedKm));
  if (km <= FREE_DELIVERY_RADIUS_KM) {
    return {
      status: 'available',
      tone: 'free',
      distanceKm: km,
      placeName,
      headline: 'Free Delivery Available',
      message: `Free delivery is available for ${placeName} (~${km} km from our Khammam showroom — within 100 km range).`,
    };
  }
  return {
    status: 'unavailable',
    tone: 'paid',
    distanceKm: km,
    placeName,
    headline: 'Free Delivery Not Available',
    message: `Free delivery is not available for ${placeName} (~${km} km from our Khammam showroom — beyond 100 km range; standard transport charges apply).`,
  };
}

export function checkKnownDeliveryLocation(rawQuery) {
  const q = String(rawQuery || '').trim().toLowerCase();
  if (!q) return null;

  // Match exact pincode or town/city name inside address query
  const matches = KNOWN_PLACES.filter((place) =>
    place.keys.some((k) => {
      if (/^\d{6}$/.test(k)) return q.includes(k);
      const re = new RegExp(`\\b${k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'i');
      return re.test(q);
    })
  );

  if (matches.length === 0) return null;
  // If user entered a full address like "Madhira, Khammam", pick the more specific non-Khammam match when available
  const specific = matches.find((m) => m.name !== 'Khammam') || matches[0];
  const km =
    typeof specific.directKm === 'number'
      ? specific.directKm
      : haversineDistanceKm(SHOP_COORDS.lat, SHOP_COORDS.lon, specific.lat, specific.lon) * ROAD_FACTOR;
  return formatResultFromKm(specific.name, km);
}

async function fetchJsonWithTimeout(url, ms = 5000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function geocodeIndiaPlace(query) {
  const url = `https://nominatim.openstreetmap.org/search?format=json&countrycodes=in&limit=1&q=${encodeURIComponent(
    query
  )}`;
  const data = await fetchJsonWithTimeout(url, 5500);
  if (Array.isArray(data) && data.length > 0) {
    const lat = Number(data[0].lat);
    const lon = Number(data[0].lon);
    if (Number.isFinite(lat) && Number.isFinite(lon)) {
      return {
        lat,
        lon,
        label: String(data[0].display_name || query).split(',').slice(0, 2).join(', '),
      };
    }
  }
  return null;
}

/**
 * Checks whether Free Delivery (<= 100 km of Khammam shop) is available for any user-entered address or pincode.
 */
export async function checkDeliveryAvailability(rawQuery) {
  const trimmed = String(rawQuery || '').trim();
  if (!trimmed) return null;

  // 1. Instant local gazetteer check (covers major Telangana / AP towns, mandals & pincodes)
  const localHit = checkKnownDeliveryLocation(trimmed);
  if (localHit) return localHit;

  // 2. If 6-digit Indian pincode is provided, resolve district/taluk first via Postal Pincode API if needed
  const pinMatch = trimmed.match(/\b(\d{6})\b/);
  if (pinMatch && typeof fetch === 'function') {
    const pinData = await fetchJsonWithTimeout(
      `https://api.postalpincode.in/pincode/${pinMatch[1]}`,
      4500
    );
    const po = pinData?.[0]?.PostOffice?.[0];
    if (po) {
      const poPlace = `${po.Block && po.Block !== 'NA' ? po.Block : po.Name}, ${po.District}, ${po.State}`;
      const localPoHit = checkKnownDeliveryLocation(poPlace);
      if (localPoHit) return { ...localPoHit, placeName: `${po.Name}, ${po.District} (${pinMatch[1]})` };

      const geo = await geocodeIndiaPlace(`${po.District}, ${po.State}, India`);
      if (geo) {
        const km = haversineDistanceKm(SHOP_COORDS.lat, SHOP_COORDS.lon, geo.lat, geo.lon) * ROAD_FACTOR;
        return formatResultFromKm(`${po.Name}, ${po.District} (${pinMatch[1]})`, km);
      }
    }
  }

  // 3. Direct live Nominatim geocoding for arbitrary village / locality / street addresses
  if (typeof fetch === 'function') {
    const geoDirect =
      (await geocodeIndiaPlace(`${trimmed}, Telangana, India`)) ||
      (await geocodeIndiaPlace(`${trimmed}, Andhra Pradesh, India`)) ||
      (await geocodeIndiaPlace(`${trimmed}, India`));
    if (geoDirect) {
      const km =
        haversineDistanceKm(SHOP_COORDS.lat, SHOP_COORDS.lon, geoDirect.lat, geoDirect.lon) *
        ROAD_FACTOR;
      return formatResultFromKm(geoDirect.label || trimmed, km);
    }
  }

  return {
    status: 'unknown',
    tone: 'neutral',
    placeName: trimmed,
    headline: 'Unable to verify distance automatically',
    message: `Could not locate "${trimmed}". Free delivery applies within 100 km of our Khammam showroom; our team will confirm on your quotation.`,
  };
}
