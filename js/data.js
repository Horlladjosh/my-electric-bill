/**
 * Country Electricity Rates, Currencies, CO2 Factors & USD Exchange Rates
 * peakSunHours: long-term mean GHI, rounded to 0.1, World Bank/Solargis 2020 Country indicators column K.
 * https://datacatalog.worldbank.org/search/dataset/0038379/global-photovoltaic-power-potential-by-country
 * Tariff review 2026-12-14: EU entries updated to Eurostat nrg_pc_204, 2026-S1, DC band, all taxes included. https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20261030-2
 * Sweden local currency: Statistics Sweden TAB4310, H1 2026. https://www.statistikdatabasen.scb.se/pxweb/en/ssd/START__EN__EN0301__EN0301A/SSDHalvarElHus/
 * Other tariffs retained as legacy indicative estimates, not newly verified.
 * Finland GHI: central Finland 890 kWh/m2/year / 365, representative proxy, https://www.motiva.fi/en/databank/amount-of-solar-radiation-in-finland/
 * Sweden GHI: Solargis coverage south of 60 degrees N only. New carbon factors provisional estimates from prior review; not independently reverified.
 * usdExchange: Local currency units per 1.00 USD (approx 2025/2026).
 */
const COUNTRY_DATA = [
    { code: 'US', peakSunHours: 4.5, name: 'United States', rate: 0.16, currency: '$', symbol: '$', co2Factor: 0.38, usdExchange: 1.0 },
    { code: 'NG', peakSunHours: 5.4, name: 'Nigeria', rate: 210, currency: '₦', symbol: '₦', co2Factor: 0.42, usdExchange: 1500 },
    { code: 'UK', peakSunHours: 2.6, name: 'United Kingdom', rate: 0.28, currency: '£', symbol: '£', co2Factor: 0.21, usdExchange: 0.79 },
    { code: 'EU_DE', peakSunHours: 3, name: 'Germany', rate: 0.3618, currency: '€', symbol: '€', co2Factor: 0.35, usdExchange: 0.92 },
    { code: 'EU_FR', peakSunHours: 3.5, name: 'France', rate: 0.2485, currency: '€', symbol: '€', co2Factor: 0.05, usdExchange: 0.92 },
    { code: 'EU_ES', peakSunHours: 4.6, name: 'Spain', rate: 0.2509, currency: '€', symbol: '€', co2Factor: 0.18, usdExchange: 0.92 },
    { code: 'EU_IT', peakSunHours: 4.1, name: 'Italy', rate: 0.3142, currency: '€', symbol: '€', co2Factor: 0.28, usdExchange: 0.92 },
    { code: 'EU_NL', peakSunHours: 2.9, name: 'Netherlands', rate: 0.244, currency: '€', symbol: '€', co2Factor: 0.31, usdExchange: 0.92 },
    { code: 'EU_BE', peakSunHours: 2.9, name: 'Belgium', rate: 0.3575, currency: '€', symbol: '€', co2Factor: 0.16, usdExchange: 0.92 },
    { code: 'IN', peakSunHours: 5.1, name: 'India', rate: 7.5, currency: '₹', symbol: '₹', co2Factor: 0.71, usdExchange: 86.5 },
    { code: 'CN', peakSunHours: 4.1, name: 'China', rate: 0.60, currency: 'CN¥', symbol: 'CN¥', co2Factor: 0.58, usdExchange: 7.25 },
    { code: 'JP', peakSunHours: 3.6, name: 'Japan', rate: 31, currency: 'JP¥', symbol: 'JP¥', co2Factor: 0.47, usdExchange: 155.0 },
    { code: 'BR', peakSunHours: 5.3, name: 'Brazil', rate: 0.85, currency: 'R$', symbol: 'R$', co2Factor: 0.12, usdExchange: 5.70 },
    { code: 'CA', peakSunHours: 3.3, name: 'Canada', rate: 0.14, currency: 'CA$', symbol: 'CA$', co2Factor: 0.12, usdExchange: 1.40 },
    { code: 'AU', peakSunHours: 5.8, name: 'Australia', rate: 0.32, currency: 'A$', symbol: 'A$', co2Factor: 0.65, usdExchange: 1.55 },
    { code: 'ZA', peakSunHours: 5.6, name: 'South Africa', rate: 3.20, currency: 'R', symbol: 'R', co2Factor: 0.90, usdExchange: 18.2 },
    { code: 'KE', peakSunHours: 5.8, name: 'Kenya', rate: 28, currency: 'KSh', symbol: 'KSh', co2Factor: 0.25, usdExchange: 130.0 },
    { code: 'GH', peakSunHours: 5.1, name: 'Ghana', rate: 1.45, currency: 'GH₵', symbol: 'GH₵', co2Factor: 0.32, usdExchange: 15.5 },
    { code: 'EG', peakSunHours: 6.3, name: 'Egypt', rate: 1.60, currency: 'E£', symbol: 'E£', co2Factor: 0.46, usdExchange: 50.0 },
    { code: 'AE', peakSunHours: 6, name: 'United Arab Emirates', rate: 0.30, currency: 'AED', symbol: 'AED', co2Factor: 0.50, usdExchange: 3.67 },
    { code: 'SA', peakSunHours: 6.2, name: 'Saudi Arabia', rate: 0.18, currency: 'SAR', symbol: 'SAR', co2Factor: 0.52, usdExchange: 3.75 },
    { code: 'SG', peakSunHours: 4.5, name: 'Singapore', rate: 0.30, currency: 'S$', symbol: 'S$', co2Factor: 0.41, usdExchange: 1.34 },
    { code: 'MY', peakSunHours: 4.7, name: 'Malaysia', rate: 0.40, currency: 'RM', symbol: 'RM', co2Factor: 0.54, usdExchange: 4.45 },
    { code: 'ID', peakSunHours: 4.6, name: 'Indonesia', rate: 1445, currency: 'Rp', symbol: 'Rp', co2Factor: 0.72, usdExchange: 16200 },
    { code: 'PH', peakSunHours: 4.7, name: 'Philippines', rate: 11.5, currency: '₱', symbol: '₱', co2Factor: 0.60, usdExchange: 58.5 },
    { code: 'TH', peakSunHours: 4.9, name: 'Thailand', rate: 4.20, currency: '฿', symbol: '฿', co2Factor: 0.44, usdExchange: 34.5 },
    { code: 'EU_PT', peakSunHours: 4.6, name: 'Portugal', rate: 0.2367, currency: '€', symbol: '€', co2Factor: 0.128, usdExchange: 0.92 },
    { code: 'EU_IE', peakSunHours: 2.5, name: 'Ireland', rate: 0.3871, currency: '€', symbol: '€', co2Factor: 0.257, usdExchange: 0.92 },
    { code: 'EU_FI', peakSunHours: 2.4, name: 'Finland', rate: 0.2694, currency: '€', symbol: '€', co2Factor: 0.057, usdExchange: 0.92 },
    { code: 'SE', peakSunHours: 2.7, name: 'Sweden', rate: 3.3038, currency: 'SEK', symbol: 'SEK', co2Factor: 0.035, usdExchange: 10 }
];
