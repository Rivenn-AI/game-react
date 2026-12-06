import { useState } from "react";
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
import { T } from "../../../lib/types/common";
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
  /// App'dan props orqali keladi
  signupOpen: boolean;
  loginOpen: boolean;
  handleSignupClose: () => void;
  handleLoginClose: () => void;
  setSignupOpen: (isOpen: boolean) => void;
  setLoginOpen: (isOpen: boolean) => void;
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

  /////////////////////////////////////// INPUT HANDLING
  const [memberNick, setMemberNick] = useState<string>("");
  const [memberPhone, setMemberPhone] = useState<string>("");
  const [memberPassword, setMemberPassword] = useState<string>("");
  const { setAuthMember } = useGlobals(); // Global holat

  /** HANDLERS **/
  const handleUsername = (e: T) => {
    setMemberNick(e.target.value);
  };
  const handlePassword = (e: T) => {
    setMemberPassword(e.target.value);
  };
  const handlePhone = (e: T) => {
    setMemberPhone(e.target.value);
  };
  const handlePasswordKeyDown = (e: T) => {
    ///// Enter tugmasi
    if (e.key === "Enter" && signupOpen) {
      handleSignupRequest().then();
    } else if (e.key === "Enter" && loginOpen) {
      handleLoginRequest().then();
    }
  };

  // Modal yopilgach eski qiymatlar qolib ketmasin
  const resetInputs = () => {
    setMemberNick("");
    setMemberPhone("");
    setMemberPassword("");
  };

  const switchToLogin = () => {
    handleSignupClose();
    setLoginOpen(true);
  };
  const switchToSignup = () => {
    handleLoginClose();
    setSignupOpen(true);
  };

  /////////////////////////////////////// SIGN UP REQUEST
  const handleSignupRequest = async () => {
    try {
      const isFill =
        memberNick !== "" && memberPhone !== "" && memberPassword !== "";
      if (!isFill) {
        throw new Error(Messages.error3);
      }
      const signupInput: MemberInput = {
        memberNick: memberNick,
        memberPhone: memberPhone,
        memberPassword: memberPassword,
      };
      const member = new MemberService();
      const result = await member.signup(signupInput);
      // Saving authenticated user
      setAuthMember(result); ///// AUTHENTICATION
      handleSignupClose();
      resetInputs();
      sweetTopSmallSuccessAlert(`Welcome, ${result.memberNick}!`, 1200).then();
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  /////////////////////////////////////// LOGIN REQUEST
  const handleLoginRequest = async () => {
    try {
      const isFill = memberNick !== "" && memberPassword !== "";
      if (!isFill) {
        throw new Error(Messages.error3);
      }
      const loginInput: LoginInput = {
        memberNick: memberNick,
        memberPassword: memberPassword,
      };
      const member = new MemberService();
      const result = await member.login(loginInput);
      setAuthMember(result); ///// AUTHENTICATION
      handleLoginClose();
      resetInputs();
      sweetTopSmallSuccessAlert(
        `Welcome back, ${result.memberNick}!`,
        1200,
      ).then();
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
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
            {/* Chap tomondagi qora panel (Burak'dagi rasm o'rniga) */}
            <Box className="auth-side">
              <Box className="auth-logo">
                GAME<span>STORE</span>
                <i />
              </Box>
              <Box>
                <Box className="auth-side-title">Join the squad</Box>
                <Box className="auth-side-text">
                  Track orders, save favourites and collect points with every
                  purchase.
                </Box>
              </Box>
            </Box>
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
                onChange={handleUsername}
              />
              <TextField
                label="Phone number"
                variant="outlined"
                value={memberPhone}
                onChange={handlePhone}
              />
              <TextField
                label="Password"
                type="password"
                variant="outlined"
                value={memberPassword}
                onChange={handlePassword}
                onKeyDown={handlePasswordKeyDown}
              />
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
            <Box className="auth-side">
              <Box className="auth-logo">
                GAME<span>STORE</span>
                <i />
              </Box>
              <Box>
                <Box className="auth-side-title">Welcome back</Box>
                <Box className="auth-side-text">
                  Log in to continue where you left off.
                </Box>
              </Box>
            </Box>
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
                onChange={handleUsername}
              />
              <TextField
                label="Password"
                type="password"
                variant="outlined"
                value={memberPassword}
                onChange={handlePassword}
                onKeyDown={handlePasswordKeyDown}
              />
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
            </Stack>
          </Stack>
        </Fade>
      </Modal>
    </div>
  );
}
