import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function StoryDetail() {
  const { id } = useParams();
  const [story, setStory] = useState(null);

  useEffect(() => {
    fetch(`/api/stories/${id}`)
      .then(res => res.json())
      .then(data => setStory(data));
  }, [id]);

  if (!story) return <p>Loading...</p>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-2">{story.title}</h1>
      <p className="text-gray-500 mb-6">By {story.author}</p>
      <p className="leading-relaxed text-lg">{story.content}</p>
    </div>
  );
}
