import Navigation from "../Navigation";

export default function NavigationExample() {
  return (
    <div className="min-h-[200px] bg-primary relative">
      <Navigation isDark={false} onToggleTheme={() => console.log("Toggle theme")} />
      <div className="pt-20 p-8 text-white text-center">
        <p className="text-sm opacity-70">Navigation bar shown above (scroll to see effect)</p>
      </div>
    </div>
  );
}
