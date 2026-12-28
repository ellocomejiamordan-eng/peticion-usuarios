import Link from "next/link"

export default function Home() {
  return (
    <div className="flex justify-center items-center w-full h-screen">
      <Link href="datos"> 
        <h3>    
          NBA players
        </h3>
      </Link>
    </div>
  );
}
