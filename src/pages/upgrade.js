import Title from "../components/Title";

export default function UpgradePage() {
  return (
    <div className="py-20">
      <Title title="Upgrade Your Tier | GolfMotion" description="Upgrade your GolfMotion tier to unlock more features." />
      <div className="mx-auto max-w-4xl px-4 text-center">
        <h1 className="text-3xl font-bold text-gray-900">Upgrade your tier</h1>
        <p className="mt-4 text-gray-600">All GolfMotion software tiers use the same sensor. Upgrade quick and easy!</p>
      </div>
    </div>
  );
}
