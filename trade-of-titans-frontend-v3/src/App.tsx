import {Navigate,Route,Routes} from 'react-router-dom';
import Protected from './components/Protected';
import Login from './pages/Login';
import {CountryInventory,CountryMarket,CountryObjectives,CountryOverview,CountryTrade,CountryTrades} from './pages/Country';
import TradingCenter from './pages/TradingCenter';
import {AdminCountries,AdminCrises,AdminGame,AdminInventory,AdminObjectives,AdminOverview,AdminRankings,AdminResources,AdminRounds,AdminTrades} from './pages/Admin';

export default function App(){
  return <Routes>
    <Route path="/" element={<Navigate to="/login" replace/>}/>
    <Route path="/login" element={<Login/>}/>
    <Route element={<Protected role="country"/>}>
      <Route path="/country" element={<CountryOverview/>}/>
      <Route path="/country/trade" element={<CountryTrade/>}/>
      <Route path="/country/inventory" element={<CountryInventory/>}/>
      <Route path="/country/objectives" element={<CountryObjectives/>}/>
      <Route path="/country/trades" element={<CountryTrades/>}/>
      <Route path="/country/market" element={<CountryMarket/>}/>
    </Route>
    <Route element={<Protected role="trading_center"/>}>
      <Route path="/trading-center" element={<TradingCenter/>}/>
      <Route path="/trading-center/pending" element={<TradingCenter/>}/>
      <Route path="/trading-center/history" element={<TradingCenter/>}/>
      <Route path="/trading-center/market" element={<TradingCenter/>}/>
    </Route>
    <Route element={<Protected role="admin"/>}>
      <Route path="/admin" element={<AdminOverview/>}/>
      <Route path="/admin/game" element={<AdminGame/>}/>
      <Route path="/admin/rounds" element={<AdminRounds/>}/>
      <Route path="/admin/countries" element={<AdminCountries/>}/>
      <Route path="/admin/resources" element={<AdminResources/>}/>
      <Route path="/admin/inventory" element={<AdminInventory/>}/>
      <Route path="/admin/objectives" element={<AdminObjectives/>}/>
      <Route path="/admin/crises" element={<AdminCrises/>}/>
      <Route path="/admin/trades" element={<AdminTrades/>}/>
      <Route path="/admin/rankings" element={<AdminRankings/>}/>
    </Route>
    <Route path="*" element={<Navigate to="/login" replace/>}/>
  </Routes>
}
