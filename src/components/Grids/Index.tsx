import FeedCard from "../FeedCard";

function FeedGrid() {
  // Sample data with images
  const feedItems = [
    { title: "Modern Living Room", image: "https://images.unsplash.com/photo-1560185009-5fe9fd2bdc2c?w=400&h=200&fit=crop", date: "2024-01-15", likes: 124, comments: 12 },
    { title: "Cozy Bedroom Design", image: "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=400&h=200&fit=crop", date: "2024-01-14", likes: 89, comments: 7 },
    { title: "Minimalist Kitchen", image: "https://images.unsplash.com/photo-1560185008-3b6cd8d1f7b8?w=400&h=200&fit=crop", date: "2024-01-13", likes: 256, comments: 23 },
    { title: "Luxury Bathroom", image: "https://images.unsplash.com/photo-1560185127-6ed189b2345b?w=400&h=200&fit=crop", date: "2024-01-12", likes: 67, comments: 5 },
    { title: "Home Office Setup", image: "https://images.unsplash.com/photo-1560185009-5fe9fd2bdc2c?w=400&h=200&fit=crop", date: "2024-01-11", likes: 178, comments: 15 },
    { title: "Outdoor Patio", image: "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=400&h=200&fit=crop", date: "2024-01-10", likes: 92, comments: 8 },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Grid Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Gallery Feed</h1>
        <p className="text-gray-500">Discover amazing designs and inspirations</p>
      </div>

      {/* Responsive Grid */}
      <div className="
        grid 
        grid-cols-1 
        sm:grid-cols-2 
        lg:grid-cols-3 
        xl:grid-cols-4
        gap-6
        auto-rows-auto
      ">
        {feedItems.map((item, index) => (
          <FeedCard 
            key={index}
            title={item.title}
            image={item.image}
            date={item.date}
            likes={item.likes}
            comments={item.comments}
          />
        ))}
      </div>
    </div>
  );
}

export default FeedGrid;