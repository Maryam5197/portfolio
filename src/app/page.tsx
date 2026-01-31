import Image from "next/image";


export default function Home() {
return (
<section className="flex flex-col items-center text-center">
<Image
src="/maryam.jpg"
alt="maryam"
width={100}
height={200}
className="rounded-full mb-4 border-4 border-gray-300"
priority
/>


<h2 className="text-3xl font-bold mb-2">Hi, I&apos;m a Web Developer</h2>
<p className="text-gray-600 max-w-xl">
I create modern and responsive websites using Next.js, TypeScript and Tailwind CSS.
</p>
</section>
);
}