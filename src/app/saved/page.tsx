'use client'
import Container from "@/components/Container";
import { Spinner } from "@/components/ui/spinner";
import UserList from "@/components/UserList";
import { fetchSavedUsers } from "@/store/savedUserSlice";
import { useAppDispatch, useAppSelector } from "@/types/hooks";
import { useEffect } from "react";

export default function Saved() {

  const { users, loading } = useAppSelector(state => state.savedUsers);

  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchSavedUsers());
  }, [])

   if(loading) {
    return (
        <div className="flex justify-center items-center h-[60vh]">
          <Spinner className="size-6" />
        </div>
      );
  }


  return (
    <div className="">
      <Container>
        {users.length === 0 ? <p>No saved users found.</p> : <UserList users={users} showSaveButton={false} />}
      </Container>
    </div>
  );
}
