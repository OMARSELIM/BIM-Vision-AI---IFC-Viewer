
export interface IFCProperty {
  name: string;
  value: string | number | boolean;
  category?: string;
}

export interface IFCElement {
  expressID: number;
  type: string;
  name?: string;
  properties: IFCProperty[];
}

export interface BIMAnalysis {
  summary: string;
  recommendations: string[];
  structureScore: number;
}
