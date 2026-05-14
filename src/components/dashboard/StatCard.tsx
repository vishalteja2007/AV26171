interface Props {
  title: string;
  value: string;
}

export default function StatCard({
  title,
  value,
}: Props) {
  return (
    <div className="bg-[#1e293b] p-6 rounded-2xl">
      <h3 className="text-gray-400">
        {title}
      </h3>

      <p className="text-4xl font-bold text-white mt-3">
        {value}
      </p>
    </div>
  );
}