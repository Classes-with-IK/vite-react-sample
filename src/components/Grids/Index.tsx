import FeedCard from "../FeedCard";

function FeedGrid() {
  return (
    <div
      className="
      grid 
      grid-cols-3 
      gap-5"
    >
      <FeedCard title="ProCode Casa" />
      <FeedCard title="ProCode Casa" />
      <FeedCard title="ProCode Casa" />

      <FeedCard title="ProCode Casa" />
      <FeedCard title="ProCode Casa" />
      <FeedCard title="ProCode Casa" />

      <FeedCard title="ProCode Casa" />
      <FeedCard title="ProCode Casa" />
      <FeedCard title="ProCode Casa" />
    </div>
  );
}

export default FeedGrid;
