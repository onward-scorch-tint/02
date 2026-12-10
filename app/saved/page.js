import {STORIES} from "../../lib/stories";
import SavedStories from "../../components/SavedStories";
export const metadata={title:"Your reading list",description:"Stories saved to your private Dayline reading list."};
export default function SavedPage(){return <SavedStories stories={STORIES}/>;}
