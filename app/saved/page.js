import SavedStories from "../../components/SavedStories";
import { STORIES } from "../../lib/stories";

export const metadata = {
  title: "Your reading list",
  description: "Stories saved to your private Dayline reading list.",
};

export default function SavedPage() {
  return <SavedStories stories={STORIES} />;
}
