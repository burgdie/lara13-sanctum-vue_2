import useAuth from "@/composable/useAuth";


export default function redirectIfAuthenticated({ next}){
  const {authenticated, user} = useAuth();

  // console.log(authenticated.value, user.value)

  if(authenticated.value){
    return next({
      name: 'dashboard'
    });
  }

  return next();
}