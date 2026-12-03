import { Route, Routes } from "react-router";
import { templateProjects } from "../data/data";
import { TemplatePage } from "../components/template";
import Home from "../Home";

export function AppRouter () {
    return (
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/laravel-rest" element={<TemplatePage templateProject={templateProjects["Laravel · REST APIs & Traffic Control"]}/>}/>
            <Route path="/laravel-saas" element={<TemplatePage templateProject={templateProjects["Laravel · SaaS & Contest Management"]}/>}/>
            <Route path="/next-nest" element={<TemplatePage templateProject={templateProjects["Next.js · University Admissions Platform"]}/>}/>
            <Route path="/laravel-scheduled" element={<TemplatePage templateProject={templateProjects["Laravel · Scheduled Tasks & Automation"]}/>}/>
            <Route path="/server" element={<TemplatePage templateProject={templateProjects["OpenSUSE · Server Administration & Deployment"]}/>}/>
            <Route path="/php-web-scraping" element={<TemplatePage templateProject={templateProjects["PHP · Web Scraping & Data Automation"]}/>}/>
            <Route path="/python-compiler" element={<TemplatePage templateProject={templateProjects["Python · Code Execution & API Development"]}/>}/>
            <Route path="/python-microservices" element={<TemplatePage templateProject={templateProjects["Python · Microservices & Database Integration"]}/>}/>
        </Routes>
    );
}