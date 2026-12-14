/* Shared preliminary solar estimate, not an installation design. */
const SOLAR_DEFAULTS = Object.freeze({ sun: 4.5, efficiency: 0.8, usable: 0.8, batteryEfficiency: 0.9, powerFactor: 0.8, backup: 8, offset: 0.8 });
function estimateSolar(loads, settings = {}, rate = 0.16, exchange = 1) {
    const s = {...SOLAR_DEFAULTS, ...settings};
    const daily = loads.reduce((n,a)=>n+a.wattage*a.quantity*a.hoursPerDay/1000,0);
    const peak = loads.filter(a=>a.hoursPerDay>0).reduce((n,a)=>n+a.wattage*a.quantity/1000,0);
    if (!daily || !peak) return {daily, pv:0, inverter:0, battery:0, cost:0, savings:0, payback:null};
    const roundUp = (v, sizes) => sizes.find(x=>x>=v) ?? Math.ceil(v/5)*5;
    const pv = Math.ceil(daily/(s.sun*s.efficiency)*10)/10;
    const inverter = roundUp(peak*1.25/s.powerFactor,[1,1.5,2.5,3.5,5,7.5,10,15,20,30,40,50,60,80,100]);
    // Average daily demand proxy; actual backup depends on which loads run during outages.
    const battery = s.backup === 0 ? 0 : roundUp(daily*s.backup/24/(s.usable*s.batteryEfficiency),[2.5,3.5,5,7.5,10,15,20,30,40,50,60,80,100,120,150]);
    const micro = daily<1;
    const cost = (pv*(micro?220:250)+inverter*(micro?140:180)+battery*(micro?220:280)+(micro?60:daily<2.5?180:daily<5?300:400))*exchange;
    const savings = daily*30*rate*s.offset;
    return {daily,pv,inverter,battery,cost,savings,payback:savings>0?cost/(daily*365*rate*s.offset):null};
}
