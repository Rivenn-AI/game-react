import { ChangeEvent, useState } from "react";
import { Box, Button } from "@mui/material";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import { EMAIL_FORMAT, Messages, memberImageUrl } from "../../../lib/config";
import { MemberUpdateInput } from "../../../lib/types/member";
import {
  sweetErrorHandling,
  sweetTopSmallSuccessAlert,
} from "../../../lib/sweetAlert";
import MemberService from "../../services/MemberService";
import { useGlobals } from "../../hooks/useGlobals";

export function Settings() {
  const { authMember, setAuthMember } = useGlobals();
  const [memberImage, setMemberImage] = useState<string>(
    authMember ? memberImageUrl(authMember) : "/icons/default-user.svg",
  );
  const [memberUpdateInput, setMemberUpdateInput] = useState<MemberUpdateInput>(
    {
      memberNick: authMember?.memberNick,
      memberPhone: authMember?.memberPhone,
      memberEmail: authMember?.memberEmail,
      memberAddress: authMember?.memberAddress,
      memberDesc: authMember?.memberDesc,
      memberImage: authMember?.memberImage,
    },
  );

  const inputHandler = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setMemberUpdateInput({
      ...memberUpdateInput,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmitButton = async () => {
    try {
      if (!authMember) throw new Error(Messages.error2);

      if (
        memberUpdateInput.memberNick === "" ||
        memberUpdateInput.memberPhone === "" ||
        memberUpdateInput.memberAddress === "" ||
        memberUpdateInput.memberDesc === ""
      ) {
        throw new Error(Messages.error3);
      }

      const email = memberUpdateInput.memberEmail?.trim();
      if (email && !EMAIL_FORMAT.test(email)) throw new Error(Messages.error11);

      const memberService = new MemberService();
      const updatedMember = await memberService.updateMember(memberUpdateInput);
      setAuthMember(updatedMember);
      await sweetTopSmallSuccessAlert("Profile updated!", 900);
    } catch (err) {
      console.log(err);
      await sweetErrorHandling(err);
    }
  };

  const memberImageViewer = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const imageTypes = ["image/jpg", "image/jpeg", "image/png"];
    if (!imageTypes.includes(file.type)) {
      sweetErrorHandling(new Error(Messages.error5));
      return;
    }

    setMemberUpdateInput({ ...memberUpdateInput, memberImage: file });
    setMemberImage(URL.createObjectURL(file));
  };

  return (
    <Box className="settings">
      <Box className="member-media-frame">
        <img src={memberImage} className="mb-image" alt="avatar" />
        <div className="media-change-box">
          <span>Profile photo</span>
          <p>JPG, JPEG or PNG</p>
          <Button
            component="label"
            variant="outlined"
            color="inherit"
            size="small"
            startIcon={<CloudUploadOutlinedIcon />}
          >
            Upload
            <input
              type="file"
              accept="image/jpeg,image/png"
              onChange={memberImageViewer}
              hidden
            />
          </Button>
        </div>
      </Box>

      <Box className="input-frame">
        <div className="long-input">
          <label className="spec-label">Username</label>
          <input
            className="spec-input"
            type="text"
            name="memberNick"
            placeholder={authMember?.memberNick ?? "Username"}
            value={memberUpdateInput.memberNick ?? ""}
            onChange={inputHandler}
          />
        </div>
      </Box>
      <Box className="input-frame">
        <div className="long-input">
          <label className="spec-label">
            Email (needed if you forget your password)
          </label>
          <input
            className="spec-input"
            type="email"
            name="memberEmail"
            placeholder="you@example.com"
            value={memberUpdateInput.memberEmail ?? ""}
            onChange={inputHandler}
          />
        </div>
      </Box>
      <Box className="input-frame">
        <div className="short-input">
          <label className="spec-label">Phone</label>
          <input
            className="spec-input"
            type="text"
            name="memberPhone"
            placeholder={authMember?.memberPhone ?? "no phone"}
            value={memberUpdateInput.memberPhone ?? ""}
            onChange={inputHandler}
          />
        </div>
        <div className="short-input">
          <label className="spec-label">Address</label>
          <input
            className="spec-input"
            type="text"
            name="memberAddress"
            placeholder="City, street"
            value={memberUpdateInput.memberAddress ?? ""}
            onChange={inputHandler}
          />
        </div>
      </Box>
      <Box className="input-frame">
        <div className="long-input">
          <label className="spec-label">About you</label>
          <textarea
            className="spec-textarea"
            name="memberDesc"
            placeholder="Favourite games, your setup..."
            value={memberUpdateInput.memberDesc ?? ""}
            onChange={inputHandler}
          />
        </div>
      </Box>
      <Box className="save-box">
        <Button
          variant="contained"
          className="save-btn"
          onClick={handleSubmitButton}
        >
          Save changes
        </Button>
      </Box>
    </Box>
  );
}
