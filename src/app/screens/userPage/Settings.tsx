import { useState } from "react";
import { Box, Button } from "@mui/material";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import { Messages, serverApi } from "../../../lib/config";
import { MemberUpdateInput } from "../../../lib/types/member";
import { T } from "../../../lib/types/common";
import {
  sweetErrorHandling,
  sweetTopSmallSuccessAlert,
} from "../../../lib/sweetAlert";
import MemberService from "../../services/MemberService";
import { useGlobals } from "../../hooks/useGlobals";

export function Settings() {
  const { authMember, setAuthMember } = useGlobals();
  const [memberImage, setMemberImage] = useState<string>(
    authMember?.memberImage
      ? `${serverApi}/${authMember.memberImage}`
      : "/icons/default-user.svg",
  );
  const [memberUpdateInput, setMemberUpdateInput] = useState<MemberUpdateInput>(
    {
      memberNick: authMember?.memberNick,
      memberPhone: authMember?.memberPhone,
      memberAddress: authMember?.memberAddress,
      memberDesc: authMember?.memberDesc,
      memberImage: authMember?.memberImage,
    },
  );

  /** HANDLERS **/
  const memberNickHandler = (e: T) => {
    memberUpdateInput.memberNick = e.target.value;
    setMemberUpdateInput({ ...memberUpdateInput });
  };

  const memberPhoneHandler = (e: T) => {
    memberUpdateInput.memberPhone = e.target.value;
    setMemberUpdateInput({ ...memberUpdateInput });
  };

  const memberAddressHandler = (e: T) => {
    memberUpdateInput.memberAddress = e.target.value;
    setMemberUpdateInput({ ...memberUpdateInput });
  };

  const memberDescriptionHandler = (e: T) => {
    memberUpdateInput.memberDesc = e.target.value;
    setMemberUpdateInput({ ...memberUpdateInput });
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

      const memberService = new MemberService();
      const updatedMember = await memberService.updateMember(memberUpdateInput);
      setAuthMember(updatedMember);
      await sweetTopSmallSuccessAlert("Profile updated!", 900);
    } catch (err) {
      console.log(err);
      await sweetErrorHandling(err);
    }
  };

  const memberImageViewer = (e: T) => {
    const file = e.target.files?.[0];
    if (!file) return;

    console.log("file:", file);
    const fileType = file.type;
    const validateImageTypes = ["image/jpg", "image/jpeg", "image/png"];

    if (!validateImageTypes.includes(fileType)) {
      sweetErrorHandling(new Error(Messages.error5)).then();
      return;
    }

    memberUpdateInput.memberImage = file;
    setMemberUpdateInput({ ...memberUpdateInput });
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
            onChange={memberNickHandler}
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
            onChange={memberPhoneHandler}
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
            onChange={memberAddressHandler}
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
            onChange={memberDescriptionHandler}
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
