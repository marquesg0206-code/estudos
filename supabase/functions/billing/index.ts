import Stripe from 'npm:stripe@23.4.0';
import { billing } from './service.mjs';

const env=(k:string)=>Deno.env.get(k) || '';
const key=env('STRIPE_TEST_KEY');
const site=env('ASTRA_TEST_SITE');
const prices={month:env('STRIPE_PRICE_MONTH'),year:env('STRIPE_PRICE_YEAR')};
if(!key.startsWith('sk_test_')||!Object.values(prices).every(x=>/^price_[a-zA-Z0-9]+$/.test(x))||
   !/^https:\/\/|^http:\/\/(localhost|127\.0\.0\.1)(:|\/)/.test(site))throw Error('Configuração de teste inválida');
const stripe=new Stripe(key,{httpClient:Stripe.createFetchHttpClient(),maxNetworkRetries:1,timeout:5000});
Deno.serve(billing({stripe,site,prices,authenticate:async(authorization:string)=>{
  const res=await fetch(env('SUPABASE_URL')+'/auth/v1/user',{
    headers:{authorization,apikey:env('SUPABASE_ANON_KEY')},redirect:'error'
  });
  return res.ok?res.json():null;
}}));
