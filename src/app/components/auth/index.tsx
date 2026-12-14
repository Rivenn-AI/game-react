import { KeyboardEvent, ReactNode, useEffect, useState } from "react";
import {
  Box,
  Button,
  Fade,
  IconButton,
  Modal,
  Stack,
  TextField,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import {
  EMAIL_FORMAT,
  MIN_PASSWORD_LENGTH,
  Messages,
  PHONE_FORMAT,
} from "../../../lib/config";
import MemberService from "../../services/MemberService";
import { sweetTopSmallSuccessAlert } from "../../../lib/sweetAlert";
import { useGlobals } from "../../hooks/useGlobals";
import "../../../css/auth.css";

interface AuthenticationModalProps {
  signupOpen: boolean;
  loginOpen: boolean;
  setSignupOpen: (isOpen: boolean) => void;
  setLoginOpen: (isOpen: boolean) => void;
}

interface AuthLayoutProps {
  open: boolean;
  onClose: () => void;
  sideTitle: string;
  sideText: string;
  title: string;
  children: ReactNode;
}

function AuthLayout(props: AuthLayoutProps) {
  const { open, onClose, sideTitle, sideText, title, children } = props;

  return (
    <Modal
      className="auth-modal"
      open={open}
      onClose={onClose}
      closeAfterTransition
      slotProps={{ backdrop: { timeout: 400 } }}
    >
      <Fade in={open}>
        <Stack className="auth-paper" direction="row">
          <Box className="auth-side">
            <Box className="auth-logo">
              GAME<span>STORE</span>
              <i />
            </Box>
            <Box>
              <Box className="auth-side-title">{sideTitle}</Box>
              <Box className="auth-side-text">{sideText}</Box>
            </Box>
          </Box>
          <Stack className="auth-form">
            <IconButton className="auth-close" aria-label="close" onClick={onClose}>
              <CloseIcon />
            </IconButton>
            <h2>{title}</h2>
            {children}
          </Stack>
        </Stack>
      </Fade>
    </Modal>
  );
}

export default function AuthenticationModal(props: AuthenticationModalProps) {
  const { signupOpen, loginOpen, setSignupOpen, setLoginOpen } = props;
  const { setAuthMember } = useGlobals();
  const [memberNick, setMemberNick] = useState<string>("");
  const [memberPhone, setMemberPhone] = useState<string>("");
  const [memberEmail, setMemberEmail] = useState<string>("");
  const [memberPassword, setMemberPassword] = useState<string>("");
  const [forgotOpen, setForgotOpen] = useState<boolean>(false);
  const [isSent, setIsSent] = useState<boolean>(false);

  const [problem, setProblem] = useState<string>("");
  const [waitSeconds, setWaitSeconds] = useState<number>(0);

  useEffect(() => {
    if (waitSeconds <= 0) return;
    const timer = setTimeout(() => {
      setWaitSeconds(waitSeconds - 1);
      if (waitSeconds === 1) setProblem("");
    }, 1000);
    return () => clearTimeout(timer);
  }, [waitSeconds]);

  const waitText = `${Math.floor(waitSeconds / 60)}:${String(waitSeconds % 60).padStart(2, "0")}`;

  const showProblem = (err: any) => {
    const error = err?.response?.data ?? err;
    setProblem(error?.message ?? Messages.error1);
    setWaitSeconds(error?.waitSeconds ?? 0);
  };

  const resetInputs = () => {
    setProblem("");
    setMemberNick("");
    setMemberPhone("");
    setMemberEmail("");
    setMemberPassword("");
  };

  const handleSignupRequest = async () => {
    try {
      if (!memberNick || !memberPhone || !memberPassword) {
        throw new Error(Messages.error3);
      }
      if (!memberNick.trim()) throw new Error(Messages.error8);
      if (!PHONE_FORMAT.test(memberPhone.trim())) {
        throw new Error(Messages.error9);
      }
      const email = memberEmail.trim();
      if (email && !EMAIL_FORMAT.test(email)) {
        throw new Error(Messages.error11);
      }
      if (memberPassword.length < MIN_PASSWORD_LENGTH) {
        throw new Error(Messages.error10);
      }

      const result = await new MemberService().signup({
        memberNick,
        memberPhone,
        memberEmail: email,
        memberPassword,
      });
      setAuthMember(result);
      setSignupOpen(false);
      resetInputs();
      sweetTopSmallSuccessAlert(`Welcome, ${result.memberNick}!`, 1200);
    } catch (err) {
      console.log(err);
      showProblem(err);
    }
  };

  const handleLoginRequest = async () => {
    try {
      if (!memberNick || !memberPassword) throw new Error(Messages.error3);

      const result = await new MemberService().login({
        memberNick,
        memberPassword,
      });
      setAuthMember(result);
      setLoginOpen(false);
      resetInputs();
      sweetTopSmallSuccessAlert(`Welcome back, ${result.memberNick}!`, 1200);
    } catch (err) {
      console.log(err);
      showProblem(err);
    }
  };

  const handleForgotRequest = async () => {
    try {
      setProblem("");
      if (!EMAIL_FORMAT.test(memberEmail.trim())) {
        throw new Error(Messages.error11);
      }
      await new MemberService().forgotPassword(memberEmail);
      setIsSent(true);
    } catch (err) {
      console.log(err);
      showProblem(err);
    }
  };

  const handlePasswordKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "Enter") return;
    if (signupOpen) handleSignupRequest();
    else if (loginOpen && waitSeconds === 0) handleLoginRequest();
  };

  const switchToLogin = () => {
    if (waitSeconds === 0) setProblem("");
    setSignupOpen(false);
    setForgotOpen(false);
    setLoginOpen(true);
  };

  const switchToSignup = () => {
    if (waitSeconds === 0) setProblem("");
    setLoginOpen(false);
    setSignupOpen(true);
  };

  const switchToForgot = () => {
    if (waitSeconds === 0) setProblem("");
    setIsSent(false);
    setLoginOpen(false);
    setForgotOpen(true);
  };

  const emailField = (
    <TextField
      label={signupOpen ? "Email (optional)" : "Email"}
      helperText={signupOpen && "Needed only if you forget your password"}
      type="email"
      autoComplete="email"
      variant="outlined"
      value={memberEmail}
      onChange={(e) => {
        setMemberEmail(e.target.value);
        setIsSent(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" && forgotOpen) handleForgotRequest();
      }}
    />
  );

  const usernameField = (
    <TextField
      label="Username"
      variant="outlined"
      value={memberNick}
      onChange={(e) => {
        setMemberNick(e.target.value);
        setProblem("");
        setWaitSeconds(0);
      }}
    />
  );

  const problemText = problem && (
    <Box className="auth-problem" role="alert">
      {problem}
    </Box>
  );

  const passwordField = (
    <TextField
      label="Password"
      type="password"
      variant="outlined"
      value={memberPassword}
      onChange={(e) => setMemberPassword(e.target.value)}
      onKeyDown={handlePasswordKeyDown}
    />
  );

  return (
    <div>
      <AuthLayout
        open={signupOpen}
        onClose={() => setSignupOpen(false)}
        sideTitle="Join the squad"
        sideText="Get 10% off your first order, up to $50. Track orders and save favourites."
        title="Create account"
      >
        {usernameField}
        <TextField
          label="Phone number"
          placeholder="010-1234-5678"
          variant="outlined"
          value={memberPhone}
          onChange={(e) => setMemberPhone(e.target.value)}
        />
        {emailField}
        {passwordField}
        {problemText}
        <Button
          variant="contained"
          color="secondary"
          className="auth-submit"
          onClick={handleSignupRequest}
        >
          Sign up
        </Button>
        <Box className="auth-switch">
          Already have an account?{" "}
          <button onClick={switchToLogin}>Log in</button>
        </Box>
      </AuthLayout>

      <AuthLayout
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        sideTitle="Welcome back"
        sideText="Log in to continue where you left off."
        title="Log in"
      >
        {usernameField}
        {passwordField}
        {problemText}
        <Button
          variant="contained"
          color="secondary"
          className="auth-submit"
          disabled={waitSeconds > 0}
          onClick={handleLoginRequest}
        >
          {waitSeconds > 0 ? `Please wait ${waitText}` : "Log in"}
        </Button>
        <Box className="auth-switch">
          <button onClick={switchToForgot}>Forgot your password?</button>
        </Box>
        <Box className="auth-switch">
          New to GameStore?{" "}
          <button onClick={switchToSignup}>Create account</button>
        </Box>
      </AuthLayout>

      <AuthLayout
        open={forgotOpen}
        onClose={() => setForgotOpen(false)}
        sideTitle="It happens"
        sideText="We will send you a link to set a new password."
        title="Forgot password"
      >
        {emailField}
        {problemText}
        {isSent && (
          <Box className="auth-sent" role="status">
            If an account has this email, we sent a link to it. The link works
            for 30 minutes. Check your spam folder too.
          </Box>
        )}
        <Button
          variant="contained"
          color="secondary"
          className="auth-submit"
          disabled={isSent || waitSeconds > 0}
          onClick={handleForgotRequest}
        >
          {waitSeconds > 0 ? `Please wait ${waitText}` : "Send link"}
        </Button>
        <Box className="auth-switch">
          <button onClick={switchToLogin}>Back to log in</button>
        </Box>
      </AuthLayout>
    </div>
  );
}
