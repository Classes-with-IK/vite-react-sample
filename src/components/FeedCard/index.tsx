interface FeedProps {
  title: string;
  image?: string;
  description?: string;
  date?: string;
  likes?: number;
  comments?: number;
}

function FeedCard(props: FeedProps) {
  return (
    <div className="
      group
      bg-white 
      rounded-xl 
      shadow-lg 
      overflow-hidden
      transition-all 
      duration-300 
      ease-in-out
      hover:shadow-2xl 
      hover:-translate-y-1
      cursor-pointer
      flex 
      flex-col
      h-96
    ">
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden bg-gray-200">
        <img 
          src={props.image || "https://via.placeholder.com/400x200?text=No+Image"} 
          alt={props.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      {/* Content Container */}
      <div className="flex-1 p-5 flex flex-col">
        {/* Title */}
        <h2 className="
          text-xl 
          font-bold 
          text-gray-800 
          mb-2
          line-clamp-2
          group-hover:text-blue-600
          transition-colors
          duration-200
        ">
          {props.title}
        </h2>

        {/* Date */}
        {props.date && (
          <p className="text-xs text-gray-400 mb-2 flex items-center gap-1">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {props.date}
          </p>
        )}

        {/* Description */}
        <p className="
          text-sm 
          text-gray-600 
          line-clamp-3
          leading-relaxed
          flex-1
        ">
          {props.description || "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."}
        </p>

        {/* Interaction Buttons */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
          <div className="flex items-center gap-3">
            {/* Likes */}
            <button className="flex items-center gap-1 text-gray-500 hover:text-red-500 transition-colors duration-200">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              <span className="text-sm">{props.likes || 0}</span>
            </button>

            {/* Comments */}
            <button className="flex items-center gap-1 text-gray-500 hover:text-blue-500 transition-colors duration-200">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <span className="text-sm">{props.comments || 0}</span>
            </button>
          </div>

          {/* Share button */}
          <button className="text-gray-400 hover:text-gray-600 transition-colors duration-200">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default FeedCard;