import UserLists from "@/components/UserLists";
const page = async () => {
const res = await fetch('https://jsonplaceholder.typicode.com/users');
const data = await res.json();

  return (
    <>
    <div className="h-full w-full flex flex-col justify-center items-center gap-5  p-10">
      <h1 className="text-lg font-bold">User Posts</h1>
      <UserLists users={data} />
      </div>
    </>
  )
}

export default page

