export type Protein = 'beef' | 'chicken' | 'fish' | 'pork';
export type Person = 'scott' | 'amy';
export type Unit = 'g' | 'ml' | 'each';
export type Ingredient = {
  id: string; name: string; quantity: number; unit: Unit; form: 'raw' | 'cooked' | 'dry';
  protein?: Protein;
};
export type Prep = { id: string; text: string; activeMinutes: number; leadMinutes: number };
export type Recipe = {
  id: string; revision: number; title: string; protein: Protein; cuisine: string;
  activeMinutes: number; dinnerMinutes: number; servings: number;
  ingredients: Ingredient[]; steps: string[]; prep: Prep[];
  source?: { url: string; publisher: string; note: string };
  image?: { url: string; credit: string; permission: 'owned' | 'licensed' | 'public-domain' };
};
export type Preferences = Record<string, Partial<Record<Person, -1 | 0 | 1>>>;
export type History = { mealId: string; date: string; protein: Protein; outcome: 'cooked' | 'skipped' | 'planned' };
export type Lot = Ingredient & { lotId: string; expires: string; confirmed: boolean; reserved: number; location: 'pantry' | 'fridge' | 'freezer' };
export type Slot = { date: string; recipe: Recipe; servings: number; outcome: 'planned' | 'cooked' | 'skipped' };
export type Week = {
  id: string; version: number; status: 'survey' | 'finalized';
  selected: string[]; rejected: string[]; offered: string[]; slots: Slot[];
};
export type Settings = { weeklyBudget?:number|null; dinners: number; servings: number; dinnerTime: string; allergies: string; restrictionsConfirmed: boolean };
export type MemberAccount = {username:string;subject:string;version:number;enabled:boolean;setupUntil?:number};
export type Household = {
  member?: MemberAccount;
  revision: number; inviteVersion: number; settings: Settings; recipes: Recipe[];
  preferences: Preferences; history: History[]; pantry: Lot[]; week: Week;
  archived: Week[];
  prepStatus: Record<string,{state:'done'|'snoozed'|'blocked';until?:string}>;
  shopping: Record<string,{store:'wholefoods'|'safeway';pack?:number}>;
  notifications: Record<string, 'claimed' | 'sent' | 'uncertain'>;
};
export type Actor = { person: Person; role: 'owner' | 'selector' | 'member'; week?: string; inviteVersion?: number; memberId?:string;memberVersion?:number };
