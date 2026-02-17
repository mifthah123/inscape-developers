
import React from 'react';
import { Home, Ruler, Hammer, Paintbrush, HardHat, ShieldCheck } from 'lucide-react';
import { Service, Project, TeamMember, TimelineEvent } from './types';

export const COLORS = {
    primary: '#1E3A8A', // Deep Navy
    accent: '#0EA5E9',  // Sky Blue
    light: '#F8FAFC',
};

export const SERVICES: Service[] = [
    {
        id: 1,
        title: 'Custom Home Building',
        description: 'We turn your vision into reality with bespoke residential projects tailored to your lifestyle.',
        icon: <Home className="w-8 h-8" />
    },
    {
        id: 2,
        title: 'Architectural Design',
        description: 'Collaborative planning and design phases to ensure every detail is meticulously accounted for.',
        icon: <Ruler className="w-8 h-8" />
    },
    {
        id: 3,
        title: 'Structural Renovation',
        description: 'Revitalizing existing spaces while maintaining structural integrity and enhancing modern aesthetics.',
        icon: <Hammer className="w-8 h-8" />
    },
    {
        id: 4,
        title: 'Interior Finishing',
        description: 'High-end interior work that brings luxury and comfort to the most intimate parts of your home.',
        icon: <Paintbrush className="w-8 h-8" />
    },
    {
        id: 5,
        title: 'Project Management',
        description: 'Full-cycle management from site preparation to final walkthrough, ensuring on-time delivery.',
        icon: <HardHat className="w-8 h-8" />
    },
    {
        id: 6,
        title: 'Quality Assurance',
        description: 'Rigorous inspections and top-tier materials to guarantee your home stands the test of time.',
        icon: <ShieldCheck className="w-8 h-8" />
    }
];

export const PROJECTS: Project[] = [

    {
        id: 1,
        title: 'Evergreen Estate',
        category: 'Sustainable Design',
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1000',
        description: 'Eco-friendly luxury living integrated with natural surroundings.'
    },
    {
        id: 2,
        title: 'Heritage Manor',
        category: 'Classical Revival',
        image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&q=80&w=1000',
        description: 'Meticulous restoration of a 1920s historical residential landmark.'
    }
];

export const TEAM: TeamMember[] = [
    {
        id: 1,
        name: "Julian Sterling",
        role: "Founder & CEO",
        bio: "With over 25 years in structural engineering, Julian leads Inscape with a vision for enduring quality.",
        image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400"
    },
    {
        id: 2,
        name: "Elena Rossi",
        role: "Principal Architect",
        bio: "An award-winning designer specialized in minimalist coastal residences and sustainable urban lofts.",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400"
    },
    {
        id: 3,
        name: "Marcus Thorne",
        role: "Director of Construction",
        bio: "Marcus ensures every rivet and beam meets our 'Inscape Standard' for technical perfection.",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400"
    }
];

export const TIMELINE: TimelineEvent[] = [
    {
        year: "2008",
        title: "The Foundation",
        description: "Inscape was founded as a boutique renovation firm in the heart of the Design District."
    },
    {
        year: "2013",
        title: "Scaling Up",
        description: "Won our first major residential development contract for the Skyview Urban Lofts."
    },
    {
        year: "2018",
        title: "Sustainability Leap",
        description: "Pioneered the 'Carbon-Zero' building framework now used across all our coastal estates."
    },
    {
        year: "2024",
        title: "The Future",
        description: "Integrating AI-driven architectural planning to reduce waste and enhance design precision."
    }
];
