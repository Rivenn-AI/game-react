import { KeyboardEvent, ReactNode, useState } from "react";
import {
  Backdrop,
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
import {
  sweetErrorHandling,
  sweetTopSmallSuccessAlert,
} from "../../../lib/sweetAlert";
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
      slots={{ backdrop: Backdrop }}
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

  const resetInputs = () => {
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
      sweetErrorHandling(err);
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
      sweetErrorHandling(err);
    }
  };

  // Enter in the password field sends the form
  const handlePasswordKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "Enter") return;
    if (signupOpen) handleSignupRequest();
    else if (loginOpen) handleLoginRequest();
  };

  const switchToLogin = () => {
    setSignupOpen(false);
    setLoginOpen(true);
  };

  const switchToSignup = () => {
    setLoginOpen(false);
    setSignupOpen(true);
  };

  const usernameField = (
    <TextField
      label="Username"
      variant="outlined"
      value={memberNick}
      onChange={(e) => setMemberNick(e.target.value)}
    />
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
        sideText="Track orders, save favourites and collect points with every purchase."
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
        <Button
          variant="contained"
          color="secondary"
          className="auth-submit"
          onClick={handleLoginRequest}
        >
          Log in
        </Button>
        <Box className="auth-switch">
          New to GameStore?{" "}
          <button onClick={switchToSignup}>Create account</button>
        </Box>
      </AuthLayout>
    </div>
  );
}
