import { ChangeEvent, useEffect, useState } from "react";
import { Box, Button } from "@mui/material";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import { imageUrl, Messages } from "../../../lib/config";
import { MemberUpdateInput } from "../../../lib/types/member";
import {
  sweetErrorHandling,
  sweetTopSmallSuccessAlert,
} from "../../../lib/sweetAlert";
import MemberService from "../../services/MemberService";
import { useGlobals } from "../../hooks/useGlobals";

const VALID_IMAGE_TYPES = ["image/jpg", "image/jpeg", "image/png"];

export function Settings() {
  const { authMember, setAuthMember } = useGlobals();
  const [memberImage, setMemberImage] = useState<string>(
    imageUrl(authMember?.memberImage, "/icons/default-user.svg"),
  );
  const [saving, setSaving] = useState(false);
  const [memberUpdateInput, setMemberUpdateInput] = useState<MemberUpdateInput>({
    memberNick: authMember?.memberNick ?? "",
    memberPhone: authMember?.memberPhone ?? "",
    memberAddress: authMember?.memberAddress ?? "",
    memberDesc: authMember?.memberDesc ?? "",
  });

  /** Tanlangan rasm uchun yaratilgan vaqtinchalik URL'ni tozalaymiz (xotira oqmasin) */
  useEffect(() => {
    return () => {
      if (memberImage.startsWith("blob:")) URL.revokeObjectURL(memberImage);
    };
  }, [memberImage]);

  /** HANDLERS — bitta umumiy handler: input'ning name atributi bo'yicha */
  const inputHandler = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setMemberUpdateInput({ ...memberUpdateInput, [name]: value });
  };

  const memberImageViewer = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!VALID_IMAGE_TYPES.includes(file.type)) {
      sweetErrorHandling(Messages.error5);
      return;
    }
    setMemberUpdateInput({ ...memberUpdateInput, memberImage: file });
    setMemberImage(URL.createObjectURL(file));
  };

  const handleSubmitButton = async () => {
    try {
      if (!authMember) throw new Error(Messages.error2);
      if (!memberUpdateInput.memberNick?.trim() || !memberUpdateInput.memberPhone?.trim()) {
        throw new Error("Username and phone are required!");
      }

      setSaving(true);
      const memberService = new MemberService();
      const updatedMember = await memberService.updateMember({
        ...memberUpdateInput,
        memberNick: memberUpdateInput.memberNick.trim(),
        memberPhone: memberUpdateInput.memberPhone.trim(),
      });
      setAuthMember(updatedMember);
      await sweetTopSmallSuccessAlert("Profile updated!", 900);
    } catch (err) {
      console.log(err);
      await sweetErrorHandling(err);
    } finally {
      setSaving(false);
    }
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
            value={memberUpdateInput.memberNick ?? ""}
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
          disabled={saving}
          onClick={handleSubmitButton}
        >
          Save changes
        </Button>
      </Box>
    </Box>
  );
}
