export interface Project {

    id:number;

    title:string;

    category:string;

    year:string;

    description:string;

    tags:string[];

    tools:string[];

    images:string[];
    imageFit?: "cover" | "contain";

    featured:boolean;

    cardBg?:string;

}
