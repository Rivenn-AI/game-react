import { useEffect, useState } from "react";
import { Box, Button, Container } from "@mui/material";
import {
  Navigate,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import {
  ANONYMOUS,
  loadTossPayments,
  TossPaymentsWidgets,
} from "@tosspayments/tosspayments-sdk";
import OrderService from "../../services/OrderService";
import { useGlobals } from "../../hooks/useGlobals";
import { sweetErrorHandling } from "../../../lib/sweetAlert";
import { Messages } from "../../../lib/config";
import { PaymentInfo } from "../../../lib/types/order";
import "../../../css/payment.css";

const getProblemText = (err: any): string => {
  if (err?.response) return err.response.data?.message ?? Messages.error1;
  if (String(err?.code).startsWith("NEED_AGREEMENT")) {
    return "Please agree to the required terms first!";
  }
  return "Toss could not open the payment. Please try again later!";
};

export default function PaymentPage() {
  const { orderId = "" } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { authMember } = useGlobals();
  const [payment, setPayment] = useState<PaymentInfo | null>(null);
  const [widgets, setWidgets] = useState<TossPaymentsWidgets | null>(null);

  const hasFailed = searchParams.has("code");

  useEffect(() => {
    let isOld = false;
    let removeWidgets = () => {};

    const showPayment = async () => {
      try {
        const info = await new OrderService().startPayment(orderId);
        if (!info.clientKey) throw new Error("Toss is off");
        const toss = await loadTossPayments(info.clientKey);
        if (isOld) return;

        setPayment(info);
        const newWidgets = toss.widgets({ customerKey: ANONYMOUS });
        await newWidgets.setAmount({ currency: "KRW", value: info.amount });
        if (isOld) return;

        const [methods, agreement] = await Promise.all([
          newWidgets.renderPaymentMethods({ selector: "#payment-methods" }),
          newWidgets.renderAgreement({ selector: "#payment-agreement" }),
        ]);
        removeWidgets = () => {
          methods.destroy();
          agreement.destroy();
        };
        if (isOld) removeWidgets();
        else setWidgets(newWidgets);
      } catch (err) {
        console.log(err);
        if (isOld) return;
        sweetErrorHandling(getProblemText(err));
        navigate("/orders", { replace: true });
      }
    };

    if (authMember) showPayment();
    return () => {
      isOld = true;
      removeWidgets();
    };
  }, [orderId]);

  const payHandler = async () => {
    if (!widgets || !payment) return;
    const page = `${window.location.origin}/payment`;
    try {
      await widgets.requestPayment({
        orderId: `${orderId}-${Date.now()}`,
        orderName: payment.orderName,
        successUrl: `${page}/success`,
        failUrl: `${page}/${orderId}`,
      });
    } catch (err: any) {
      console.log(err);
      if (err?.code !== "USER_CANCEL") sweetErrorHandling(getProblemText(err));
    }
  };

  if (!authMember) return <Navigate to="/" replace />;

  return (
    <div className="payment-page">
      <Container maxWidth="sm">
        <h1 className="page-title">Payment</h1>
        <p className="payment-note">
          This is a test payment. No money is taken from your card or account.
        </p>
        {hasFailed && (
          <p className="payment-failed" role="alert">
            The payment was not completed. Choose a method and try again.
          </p>
        )}

        {payment ? (
          <Box className="payment-total">
            <span>{payment.orderName}</span>
            <strong>₩{payment.amount.toLocaleString("en-US")}</strong>
            <small>
              ${payment.orderTotal.toLocaleString("en-US")} at a fixed test rate
            </small>
          </Box>
        ) : (
          <Box className="page-loading" />
        )}

        <div id="payment-methods" />
        <div id="payment-agreement" />

        <Box className="payment-actions">
          <Button color="inherit" onClick={() => navigate("/orders")}>
            Back to orders
          </Button>
          <Button
            variant="contained"
            color="secondary"
            disabled={!widgets}
            onClick={payHandler}
          >
            Pay
          </Button>
        </Box>
      </Container>
    </div>
  );
}
