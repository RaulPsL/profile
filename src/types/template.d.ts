export type ProjectTheme = "python" | "node" | "laravel";

export type TemplateProject = {
    header: string;
    title: string;
    github?:string;
    demoUrl: string;
    theme?: ProjectTheme;
    summary: {
        header: string;
        title: string;
        description: string;
        tools: string[];
        url: string;
    };
    detail: {
        header: string;
        title: string;
        description: string;
        imageUrl?: string;
    }
    demo: {
        header: string;
        title: string;
        url: string
    }
}
