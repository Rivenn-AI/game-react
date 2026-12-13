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
import { Messages } from "../../../lib/config";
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

// The look shared by both windows: dark panel on the left, form on the right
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
  const [memberPassword, setMemberPassword] = useState<string>("");

  const [problem, setProblem] = useState<string>(""); // shown in the form
  const [waitSeconds, setWaitSeconds] = useState<number>(0);

  // After too many wrong passwords the backend says how long to wait
  useEffect(() => {
    if (waitSeconds <= 0) return;
    const timer = setTimeout(() => {
      setWaitSeconds(waitSeconds - 1);
      if (waitSeconds === 1) setProblem("");
    }, 1000);
    return () => clearTimeout(timer);
  }, [waitSeconds]);

  // 754 -> "12:34"
  const waitText = `${Math.floor(waitSeconds / 60)}:${String(waitSeconds % 60).padStart(2, "0")}`;

  // Our own errors have a message, the backend sends { message, waitSeconds }
  const showProblem = (err: any) => {
    const error = err?.response?.data ?? err;
    setProblem(error?.message ?? Messages.error1);
    setWaitSeconds(error?.waitSeconds ?? 0);
  };

  const resetInputs = () => {
    setProblem("");
    setMemberNick("");
    setMemberPhone("");
    setMemberPassword("");
  };

  const handleSignupRequest = async () => {
    try {
      if (!memberNick || !memberPhone || !memberPassword) {
        throw new Error(Messages.error3);
      }
      const result = await new MemberService().signup({
        memberNick,
        memberPhone,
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

  // Enter in the password field sends the form
  const handlePasswordKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "Enter") return;
    if (signupOpen) handleSignupRequest();
    else if (loginOpen && waitSeconds === 0) handleLoginRequest();
  };

  const switchToLogin = () => {
    if (waitSeconds === 0) setProblem("");
    setSignupOpen(false);
    setLoginOpen(true);
  };

  const switchToSignup = () => {
    if (waitSeconds === 0) setProblem("");
    setLoginOpen(false);
    setSignupOpen(true);
  };

  const usernameField = (
    <TextField
      label="Username"
      variant="outlined"
      value={memberNick}
      onChange={(e) => {
        setMemberNick(e.target.value);
        // The limit is for one username, another one can try at once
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
          variant="outlined"
          value={memberPhone}
          onChange={(e) => setMemberPhone(e.target.value)}
        />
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
          New to GameStore?{" "}
          <button onClick={switchToSignup}>Create account</button>
        </Box>
      </AuthLayout>
    </div>
  );
}
