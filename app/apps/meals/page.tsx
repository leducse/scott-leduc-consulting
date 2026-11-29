import type { Metadata } from 'next';
import MealApp from '@/components/meals/MealApp';
export const metadata:Metadata={title:'Our kitchen',robots:{index:false,follow:false},referrer:'no-referrer'};
export default function MealsPage(){return <MealApp/>;}
