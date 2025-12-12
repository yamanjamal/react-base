import { PointsLoader } from "components/shared/PointsLoader";

export const SplashPage = () => {
  return (
    <div className=" flex justify-center items-center min-h-screen w-full  border">
      <img className=" h-20 object-contain" src="/logo.png" alt="" />
      <PointsLoader />
    </div>
  );
};
