type Props = {
  title: string;
  price: string;
  image: string;
};

export default function TrendingItem({
  title,
  price,
  image,
}: Props) {
  return (
    <div className="flex items-center gap-4 py-3 border-b">
      <img
        src={image}
        alt={title}
        className="w-14 h-14 rounded-lg object-cover"
      />

      <div>
        <h4 className="font-medium text-gray-700">
          {title}
        </h4>

        <p className="text-gray-400 text-sm">
          {price}
        </p>
      </div>
    </div>
  );
}