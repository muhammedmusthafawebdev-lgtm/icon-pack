export interface IconMeta {
  name: string;
  category: string;
  svg: string;
  tags: string[];
}
export declare const icons: IconMeta[];
export declare const iconCount: number;
export declare const categories: string[];
export declare function getIcon(name: string): IconMeta | undefined;
export declare function searchIcons(query: string): IconMeta[];
declare const data: { name: string; version: string; count: number; icons: IconMeta[] };
export default data;
