'use client'
import Container from "@/components/Container";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import UserList from "@/components/UserList";
import { clearUsers, fetchUsers } from "@/store/usersSlice";
import { useAppDispatch, useAppSelector } from "@/types/hooks";
import { useEffect } from "react";

export default function Home() {

  const dispatch = useAppDispatch();

  const { users, loading } = useAppSelector(state => state.users)

  useEffect(() => {
    dispatch(clearUsers())
    dispatch(fetchUsers())
  }, [dispatch])


  if(loading && users.length === 0) {
   return (
      <div className="flex justify-center items-center h-[60vh]">
        <Spinner className="size-6" />
      </div>
    );
  }

  return (
    <div>
      <Container>
       <UserList users={users}/>
       <div className="flex justify-center my-3">
          <Button onClick={() =>  dispatch(fetchUsers())} disabled={loading}>{loading ? 'Loading...' : 'Load More'}</Button>
       </div> 
      </Container>
    </div>
  );
}
