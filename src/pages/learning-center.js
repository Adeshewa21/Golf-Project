import Title from "../components/Title";

export default function LearningCenterPage() {
  return (
    <div className="py-20">
      <Title title="Learning Center | GolfMotion" description="Learn more about golf swing and wrist position training." />
      <div className="mx-auto max-w-4xl px-4 text-center">
        <h1 className="text-3xl font-bold text-gray-900">Learning center</h1>
        <p className="mt-4 text-gray-600">Resources and guides to improve your golf swing.</p>
      </div>
    </div>
  );
}
