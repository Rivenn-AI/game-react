import { useEffect, useRef, useState } from "react";
import { Box, Button, Container } from "@mui/material";
import { Navigate, useNavigate, useSearchParams } from "react-router-dom";
import OrderService from "../../services/OrderService";
import MemberService from "../../services/MemberService";
import { useGlobals } from "../../hooks/useGlobals";
import { Messages } from "../../../lib/config";
import { sweetTopSmallSuccessAlert } from "../../../lib/sweetAlert";
import "../../../css/payment.css";

export default function PaymentSuccess() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { authMember, setAuthMember, setOrderBuilder } = useGlobals();
  const [problem, setProblem] = useState<string>("");
  const isSent = useRef<boolean>(false);

  useEffect(() => {
    const confirmPayment = async () => {
      try {
        await new OrderService().confirmPayment({
          paymentKey: searchParams.get("paymentKey") ?? "",
          tossOrderId: searchParams.get("orderId") ?? "",
          amount: Number(searchParams.get("amount")),
        });
      } catch (err: any) {
        console.log(err);
        setProblem(err?.response?.data?.message ?? Messages.error1);
        return;
      }

      setOrderBuilder(new Date());
      navigate("/orders?tab=processing", { replace: true });
      sweetTopSmallSuccessAlert("Payment received · +1 point", 1500);

      new MemberService()
        .getMemberDetail()
        .then(setAuthMember)
        .catch((err) => console.log(err));
    };

    if (!authMember || isSent.current) return;
    isSent.current = true;
    confirmPayment();
  }, []);

  if (!authMember) return <Navigate to="/" replace />;

  return (
    <div className="payment-page">
      <Container maxWidth="sm">
        <h1 className="page-title">
          {problem ? "Payment not completed" : "Confirming your payment"}
        </h1>
        {problem ? (
          <>
            <p className="payment-failed" role="alert">
              {problem}
            </p>
            <Button
              variant="contained"
              color="secondary"
              onClick={() => navigate("/orders", { replace: true })}
            >
              Back to orders
            </Button>
          </>
        ) : (
          <Box className="page-loading" />
        )}
      </Container>
    </div>
  );
}
