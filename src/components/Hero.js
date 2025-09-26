function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center bg-gray-50">
      <img
        src="/profile.jpg"
        alt="Profile"
        className="w-32 h-32 rounded-full shadow-lg"
      />
      <h1 className="mt-4 text-4xl font-bold">Hi, I’m Wirda 👋</h1>
      <p className="mt-2 text-lg text-gray-600">
        Junior Web Developer | React & UI/UX Enthusiast
      </p>
    </section>
  );
}

export default Hero;
