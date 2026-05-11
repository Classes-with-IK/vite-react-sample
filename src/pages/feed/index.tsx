import Avatar from "../../components/Avatar"
import FeedGrid from "../../components/Grids/Index"

function FeedPage() {
  return (
    <>
      <div className="bg-purple-800 rounded-md p-10">
        <div>
          <Avatar
            realname="Prosper Emmanuella" nickname="@ProCode ENGINE🚀" />
        </div>
        <div className="mt-10">
          <FeedGrid />
        </div>
      </div>
    </>
  );
}

export default FeedPage;