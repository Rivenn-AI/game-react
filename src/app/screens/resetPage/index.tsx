import { FormEvent, useState } from "react";
import { Button, Container, Stack, TextField } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import { MIN_PASSWORD_LENGTH, Messages } from "../../../lib/config";
import { sweetTopSmallSuccessAlert } from "../../../lib/sweetAlert";
import MemberService from "../../services/MemberService";
import { useGlobals } from "../../hooks/useGlobals";
import "../../../css/auth.css";

interface ResetPageProps {
  setLoginOpen: (isOpen: boolean) => void;
}

export default function ResetPage({ setLoginOpen }: ResetPageProps) {
  const token = useLocation().hash.slice(1);
  const navigate = useNavigate();
  const { setAuthMember } = useGlobals();
  const [password, setPassword] = useState<string>("");
  const [repeated, setRepeated] = useState<string>("");
  const [problem, setProblem] = useState<string>("");
  const [isSending, setIsSending] = useState<boolean>(false);

  const submitHandler = async (e: FormEvent) => {
    e.preventDefault();
    try {
      setProblem("");
      if (password.length < MIN_PASSWORD_LENGTH) {
        throw new Error(Messages.error10);
      }
      if (password !== repeated) throw new Error(Messages.error12);

      setIsSending(true);
      await new MemberService().resetPassword(token, password);
      setAuthMember(null);
      navigate("/", { replace: true });
      setLoginOpen(true);
      sweetTopSmallSuccessAlert("Password changed. Please log in!", 2000);
    } catch (err: any) {
      console.log(err);
      setProblem(
        err?.response?.data?.message ?? err?.message ?? Messages.error1,
      );
      setIsSending(false);
    }
  };

  return (
    <div className="reset-page">
      <Container maxWidth="xs">
        <h1 className="page-title">New password</h1>
        {token ? (
          <Stack component="form" gap={2} onSubmit={submitHandler}>
            <TextField
              label="New password"
              type="password"
              autoComplete="new-password"
              helperText="At least 8 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <TextField
              label="Repeat the password"
              type="password"
              autoComplete="new-password"
              value={repeated}
              onChange={(e) => setRepeated(e.target.value)}
            />
            {problem && (
              <div className="auth-problem" role="alert">
                {problem}
              </div>
            )}
            <Button
              type="submit"
              variant="contained"
              color="secondary"
              size="large"
              disabled={isSending}
            >
              Save password
            </Button>
          </Stack>
        ) : (
          <div className="auth-problem" role="alert">
            This link is not complete. Open the full link from your email.
          </div>
        )}
      </Container>
    </div>
  );
}
