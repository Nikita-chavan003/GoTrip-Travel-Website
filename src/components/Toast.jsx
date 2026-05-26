import { useTravel } from "../context/TravelContext.jsx";

export default function Toast() {
  const { toast } = useTravel();
  return <div className={toast ? "toast show" : "toast"}>{toast}</div>;
}
