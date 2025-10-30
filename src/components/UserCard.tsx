'use client'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { useAppDispatch } from "@/types/hooks";
import { User } from "@/types/usersType";
import { FC } from "react";
import { Button } from "./ui/button";
import { selectedUser } from "@/store/usersSlice";
import { createSavedUsers } from "@/store/savedUserSlice";
import WeatherDialog from "./WeatherDialog";

interface IUserCard {
  user: User
  showSaveButton?: boolean
}

const UserCard: FC<IUserCard> = ({ user, showSaveButton = true }) => {

  const dispatch = useAppDispatch();


  const body = {
    name: {
        first: user.name.first,
        last: user.name.last,
    },
    gender: user.gender,
    email: user.email,
    location: {
      country: user.location.country,
      city: user.location.city,
      coordinates: {
        latitude: user.location.coordinates.latitude,
        longitude: user.location.coordinates.longitude
      }
    },
    picture: {
      large: user.picture.large
    },

  }


  return (
    <Card>
      <CardHeader>
        <img src={ user.picture.large} />
        <CardTitle>{user.name.first} {user.name.last}</CardTitle>
        <CardDescription>{user.gender}</CardDescription>
        <CardAction className="flex gap-1">
          <WeatherDialog onClick={() => dispatch(selectedUser(user))} />
          {showSaveButton && <Button onClick={() => dispatch(createSavedUsers(body))}>Save</Button>}
        </CardAction>
      </CardHeader>
      <CardContent>
        <p>{user.location.country} {user.location.city}</p>
      </CardContent>
      <CardFooter>
        {user.email}
      </CardFooter>
    </Card>
  );
}

export default UserCard;