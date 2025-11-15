import react from '../src/assets/React.png'
import css from '../src/assets/css.png'

import github from '../src/assets/github.png'
import html from '../src/assets/html.png'
import javascript from '../src/assets/javascript.png'
import Netlify from '../src/assets/netlify.png'
import nodeJs from '../src/assets/NodeJs.png'
import vercel from '../src/assets/vercel.png'
import vscode from '../src/assets/vscode.png'
import firebase from '../src/assets/firebase.jpg'
import tailwindcss from '../src/assets/tailwind.png'
import expressJS from '../src/assets/Express.png'
import mongodb from '../src/assets/mongodb.png'
import nextJS from '../src/assets/next-js.png'
import feastFlow from '../src/assets/feastFlow.png'
import upcommingEvent from '../src/assets/upcommingEvent.png'
import skillPort from '../src/assets/Screenshot 2025-08-14 234421.png'


export const skillsInfo = [
    {
        title: 'Frontend development',
        skills: [
            { name: 'HTML', logo: html },
            { name: 'CSS', logo:css },
            { name: 'Javascript', logo:javascript },
            { name: 'Firebase', logo:firebase},
            { name: 'Tailwind', logo: tailwindcss },
            { name: 'React', logo:react },
        ]
    },
    {
        title: 'Backend development',
        skills: [
            { name: 'Express.js', logo: expressJS },
            { name: 'Node.js', logo:nodeJs },
            { name: 'MongoDB', logo: mongodb },

        ]
    },
    {
        title: 'tools and technology',
        skills: [
            { name: 'Github', logo: github },
            { name: 'Netlify', logo: Netlify },
            { name: 'Vercel', logo: vercel },
            { name: 'HTML', logo: vscode },

        ]
    },
    {
        title: 'Currently  learning',
        skills: [
            { name: 'Next.js', logo: nextJS },
           

        ]
    },

]

export const education = [
    {
        title : 'Diploma in computer science and engineering',
        collage : 'Jhenaidah polytechnic institute',
        status : 'completed',
        point : '3.86 out of 4',
        startingYear : 2019,
        endingYear : 2023,
        description : 'I have successfully completed my Diploma in Computer Science and Engineering, where I gained knowledge in various technologies and developed strong teamwork skills through group projects. I have also learned the basics of several programming languages, which I aim to apply and enhance in my future career. '
    }
]

export const project = [
    {
        name : 'FeastFlow',
        photo : feastFlow,
        technology : [
            'React ', 'TailwindCSS', 'MongoDB', 'JWT', 'DaisyUI', 'React router', 'Firebase'
        ],
        description: 'A platfrom where user can find available food and make a request for food . The admin  get the request from user and deliver the food as soon as possible at the location ', 
        challenges : ['implement JWT functionality for security', 'CRUD operation', 'responsive design'],
        Improvements:['add dark and night mode toggle', 'Admin credential ' ,'Animation on scrolling' , 'pagination'],
        github : 'https://github.com/fouzia65/FeastFlow-client.git',
        liveLink : 'https://feastflow-92ec5.web.app/'

    },
    {
        name : 'Upcomming event',
        photo : upcommingEvent,
        description : 'A platfrom where user can login and explore the latest event . they also can reserve a seat ',
        technology : [
            'React ', 'TailwindCSS',  'DaisyUI', 'React router', 'Firebase'
        ],
        challenges : ['authentication', 'applying  context','responsive design'],
        Improvements:['add dark and night mode toggle', 'Admin credential ' ,'Animation on scrolling' , 'pagination', 'CRUD operation'],
        github : 'https://github.com/fouzia65/event-explorer.git',
        liveLink : 'https://lucky-vacherin-9e757e.netlify.app/'

    },
    {
        name : 'SkillPort',
        photo : skillPort,
        description:'A platfrom where a recuiter post a job and the user can see the post and make a request for the job',
        technology : [
            'React ', 'TailwindCSS',  'DaisyUI', 'React router', 'Firebase', 'MongoDB '
        ],
        challenges : ['authentication', 'applying  context','responsive design'],
        Improvements:['add dark and night mode toggle', 'Admin credential ', 'bid now button that user can bid a task ' ,'Animation on scrolling' , 'pagination'],
        github : 'https://github.com/fouzia65/skillport-client-side.git',
        liveLink : 'https://skillport-project.web.app/'

    }
]

// backgroundColor = black
//  primary = #31d8ca
// secondary =  #020024
// accent = #0067c2 