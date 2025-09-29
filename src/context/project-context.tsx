'use client';

import { createContext, useContext, useState, useEffect, ReactNode, useMemo } from 'react';
import { collection, getDocs, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';

type Opportunity = {
    id: string;
    name: string;
    [key: string]: any;
};

type Submission = {
    id: string;
    name: string; // companyName
    [key: string]: any;
};

type Project = {
    id: string;
    name: string;
};

type ProjectContextType = {
    opportunities: Opportunity[];
    submissions: Submission[];
    selectedProject: Project | null;
    selectedProjectId: string | null;
    setSelectedProjectId: (id: string | null) => void;
    loading: boolean;
};

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export function ProjectProvider({ children }: { children: ReactNode }) {
    const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
    const [submissions, setSubmissions] = useState<Submission[]>([]);
    const [selectedProjectId, setSelectedProjectId] = useState<string | null>('all');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProjects = async () => {
            setLoading(true);
            try {
                const oppsSnapshot = await getDocs(collection(db, "opportunities"));
                const oppsData = oppsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Opportunity));
                setOpportunities(oppsData);

                const subsSnapshot = await getDocs(collection(db, "submissions"));
                const subsData = subsSnapshot.docs.map(doc => {
                    const data = doc.data();
                    return { id: doc.id, name: data.companyName || 'Untitled Submission', ...data } as Submission
                });
                setSubmissions(subsData);

            } catch (error) {
                console.error("Error fetching projects for context:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProjects();
    }, []);
    
    const allProjects = useMemo(() => [...opportunities, ...submissions], [opportunities, submissions]);
    const selectedProject = useMemo(() => allProjects.find(p => p.id === selectedProjectId) || null, [selectedProjectId, allProjects]);


    const value = {
        opportunities,
        submissions,
        selectedProject,
        selectedProjectId,
        setSelectedProjectId,
        loading,
    };

    return (
        <ProjectContext.Provider value={value}>
            {children}
        </ProjectContext.Provider>
    );
}

export function useProject() {
    const context = useContext(ProjectContext);
    if (context === undefined) {
        throw new Error('useProject must be used within a ProjectProvider');
    }
    return context;
}
