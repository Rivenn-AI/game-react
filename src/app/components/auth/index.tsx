import React, { useState } from "react";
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
import { LoginInput, MemberInput } from "../../../lib/types/member";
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
  handleSignupClose: () => void;
  handleLoginClose: () => void;
  setSignupOpen: (isOpen: boolean) => void;
  setLoginOpen: (isOpen: boolean) => void;
}

/** Chap tomondagi qora panel (Burak'dagi rasm o'rniga — minimalizm) */
function AuthSide({ title, text }: { title: string; text: string }) {
  return (
    <Box className="auth-side">
      <Box className="auth-logo">
        GAME<span>STORE</span>
        <i />
      </Box>
      <Box>
        <Box className="auth-side-title">{title}</Box>
        <Box className="auth-side-text">{text}</Box>
      </Box>
    </Box>
  );
}

export default function AuthenticationModal(props: AuthenticationModalProps) {
  const {
    signupOpen,
    loginOpen,
    handleSignupClose,
    handleLoginClose,
    setSignupOpen,
    setLoginOpen,
  } = props;
  const { setAuthMember } = useGlobals();

  /** INPUT HANDLING */
  const [memberNick, setMemberNick] = useState("");
  const [memberPhone, setMemberPhone] = useState("");
  const [memberPassword, setMemberPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const resetInputs = () => {
    setMemberNick("");
    setMemberPhone("");
    setMemberPassword("");
  };

  const handlePasswordKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "Enter") return;
    if (signupOpen) handleSignupRequest();
    else if (loginOpen) handleLoginRequest();
  };

  /** SIGN UP REQUEST */
  const handleSignupRequest = async () => {
    try {
      const isFill =
        memberNick.trim() !== "" &&
        memberPhone.trim() !== "" &&
        memberPassword !== "";
      if (!isFill) throw new Error(Messages.error3);

      setLoading(true);
      const signupInput: MemberInput = {
        memberNick: memberNick.trim(),
        memberPhone: memberPhone.trim(),
        memberPassword,
      };
      const member = new MemberService();
      const result = await member.signup(signupInput);

      setAuthMember(result); // AUTHENTICATION
      handleSignupClose();
      resetInputs();
      sweetTopSmallSuccessAlert(`Welcome, ${result.memberNick}!`, 1200);
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err);
    } finally {
      setLoading(false);
    }
  };

  /** LOGIN REQUEST */
  const handleLoginRequest = async () => {
    try {
      const isFill = memberNick.trim() !== "" && memberPassword !== "";
      if (!isFill) throw new Error(Messages.error3);

      setLoading(true);
      const loginInput: LoginInput = {
        memberNick: memberNick.trim(),
        memberPassword,
      };
      const member = new MemberService();
      const result = await member.login(loginInput);

      setAuthMember(result); // AUTHENTICATION
      handleLoginClose();
      resetInputs();
      sweetTopSmallSuccessAlert(`Welcome back, ${result.memberNick}!`, 1200);
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err);
    } finally {
      setLoading(false);
    }
  };

  const switchToLogin = () => {
    handleSignupClose();
    setLoginOpen(true);
  };
  const switchToSignup = () => {
    handleLoginClose();
    setSignupOpen(true);
  };

  return (
    <div>
      {/* SIGNUP MODAL */}
      <Modal
        className="auth-modal"
        open={signupOpen}
        onClose={handleSignupClose}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{ backdrop: { timeout: 400 } }}
      >
        <Fade in={signupOpen}>
          <Stack className="auth-paper" direction="row">
            <AuthSide
              title="Join the squad"
              text="Track orders, save favourites and collect points with every purchase."
            />
            <Stack className="auth-form">
              <IconButton
                className="auth-close"
                aria-label="close"
                onClick={handleSignupClose}
              >
                <CloseIcon />
              </IconButton>
              <h2>Create account</h2>
              <TextField
                label="Username"
                variant="outlined"
                value={memberNick}
                onChange={(e) => setMemberNick(e.target.value)}
              />
              <TextField
                label="Phone number"
                variant="outlined"
                value={memberPhone}
                onChange={(e) => setMemberPhone(e.target.value)}
              />
              <TextField
                label="Password"
                type="password"
                variant="outlined"
                value={memberPassword}
                onChange={(e) => setMemberPassword(e.target.value)}
                onKeyDown={handlePasswordKeyDown}
              />
              <Button
                variant="contained"
                color="secondary"
                className="auth-submit"
                disabled={loading}
                onClick={handleSignupRequest}
              >
                Sign up
              </Button>
              <Box className="auth-switch">
                Already have an account?{" "}
                <button onClick={switchToLogin}>Log in</button>
              </Box>
            </Stack>
          </Stack>
        </Fade>
      </Modal>

      {/* LOGIN MODAL */}
      <Modal
        className="auth-modal"
        open={loginOpen}
        onClose={handleLoginClose}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{ backdrop: { timeout: 400 } }}
      >
        <Fade in={loginOpen}>
          <Stack className="auth-paper" direction="row">
            <AuthSide
              title="Welcome back"
              text="Log in to continue where you left off."
            />
            <Stack className="auth-form">
              <IconButton
                className="auth-close"
                aria-label="close"
                onClick={handleLoginClose}
              >
                <CloseIcon />
              </IconButton>
              <h2>Log in</h2>
              <TextField
                label="Username"
                variant="outlined"
                value={memberNick}
                onChange={(e) => setMemberNick(e.target.value)}
              />
              <TextField
                label="Password"
                type="password"
                variant="outlined"
                value={memberPassword}
                onChange={(e) => setMemberPassword(e.target.value)}
                onKeyDown={handlePasswordKeyDown}
              />
              <Button
                variant="contained"
                color="secondary"
                className="auth-submit"
                disabled={loading}
                onClick={handleLoginRequest}
              >
                Log in
              </Button>
              <Box className="auth-switch">
                New to GameStore?{" "}
                <button onClick={switchToSignup}>Create account</button>
              </Box>
            </Stack>
          </Stack>
        </Fade>
      </Modal>
    </div>
  );
}
