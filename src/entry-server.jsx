import { renderToString } from 'react-dom/server';
import App from './App';
import { journals } from './data/journals';
import { apps, bookPaths, pageMeta } from './data/pages';
import { resources } from './pages/Resources';
export const routes = {...pageMeta,
 '/product-studio': ['Product Studio', 'Turn phone photos and rough notes into ready-to-publish product listings. Plan shots and draft shop copy for one item or a whole batch. $19 once.'],
 '/product-studio/download': ['Your Product Studio download','Retrieve your purchased package.'],
 '/product-studio/license': ['Product Studio license','Personal and internal business use.'],
 '/video-producer': ['Video Producer', 'Plan one shoot for three platforms with a camera card, edit map and 500 hook options. $19 one-time download.'],
 '/video-producer/download': ['Your Video Producer download','Retrieve your purchased package.'],
 '/video-producer/license': ['Video Producer license','Personal and internal business use.'],
 '/chathistoryminer': ['Free Chat History Miner', 'Recover decisions, tasks and unfinished projects from your exported chats. Try a fictional example or download the free AI skill.'],
 '/ai-workforce-builder': ['AI Workforce Builder', 'Plan and test recurring work in a ChatGPT Dot or compatible chat. Includes guided setup, practice cases and Workforce HQ. $49 early access download.'],
 '/ai-workforce-builder/download': ['Your AI Workforce Builder download', 'Retrieve your digital package.'],
 '/ai-workforce-builder/license': ['AI Workforce Builder license', 'Personal and internal business use and download terms.'],
 '/strategic-thinking': ['Strategic Thinking System for your AI', 'A $49 downloadable thinking process with human review, context questions, 164 tool cards and a four-movement cycle.'],
 '/strategic-thinking/start': ['Set up the Strategic Thinking System', 'Load the instructions, confirm access and begin with one real business question.'],
 '/strategic-thinking/download': ['Your Strategic Thinking download', 'Retrieve your purchased Strategic Thinking System and open the setup guide.'],
 '/strategic-thinking/license': ['Strategic Thinking digital product license', 'Permitted personal and internal business use, source restrictions, purchase information and support.'],
};
for (const j of journals) routes[bookPaths[j.id]]=[j.title,j.description];
for (const a of apps) routes['/apps/'+a.slug]=[a.name,a.description];
for (const [path,r] of Object.entries(resources)) routes[path]=[r.title,r.description];
export function render(path){return renderToString(<App path={path}/>)}
