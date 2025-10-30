'use client'

import { FC } from "react";
import UserCard from "./UserCard";
import { User } from "@/types/usersType";

interface IUserList {
  users: User[]
  showSaveButton?: boolean
}

const UserList: FC<IUserList> = ({ users, showSaveButton }) => {


  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-4">
      {
        users?.map(user => {
          return <UserCard key={user.email}  showSaveButton={showSaveButton} user={user} />
        }
        )
      }
    </div>
  );
}

export default UserList;