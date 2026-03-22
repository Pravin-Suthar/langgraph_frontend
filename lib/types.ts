export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export interface CurrencyInfo {
  code: string;
  name: string;
  symbol: string;
}

export interface CountryData {
  name: string;
  official_name: string;
  flag_emoji: string;
  capital: string[];
  population: number;
  area_km2: number;
  region: string;
  subregion: string;
  currencies: CurrencyInfo[];
  languages: string[];
  timezones: string[];
  borders: string[];
  continent: string[];
  independent: boolean;
  un_member: boolean;
  calling_code: string;
  tld: string[];
  driving_side: string;
  landlocked: boolean;
}

export interface QueryRequest {
  question: string;
  chat_history: ChatMessage[];
  active_country: string | null;
  advanced_context: boolean;
}

export interface QueryResponse {
  success: boolean;
  answer: string | null;
  country: string | null;
  fields_requested: string[] | null;
  data: CountryData | null;
  error: string | null;
}
