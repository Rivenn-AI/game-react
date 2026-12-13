import { useEffect, useState } from "react";
import { Box } from "@mui/material";
import dayjs from "dayjs";
import AdminService from "../../services/AdminService";
import { Member } from "../../../lib/types/member";
import { MemberStatus } from "../../../lib/enums/member.enum";
import { memberImageUrl } from "../../../lib/config";
import {
  sweetErrorHandling,
  sweetTopSmallSuccessAlert,
} from "../../../lib/sweetAlert";

const statusLabel: Record<MemberStatus, string> = {
  [MemberStatus.ACTIVE]: "Active",
  [MemberStatus.BLOCK]: "Blocked",
  [MemberStatus.DELETE]: "Deleted",
};

export default function AdminUsers() {
  const [users, setUsers] = useState<Member[] | null>(null);

  useEffect(() => {
    new AdminService().getUsers().then(setUsers).catch(sweetErrorHandling);
  }, []);

  if (!users) return <Box className="page-loading" />;

  const statusHandler = async (memberId: string, status: MemberStatus) => {
    try {
      const updated = await new AdminService().updateUserStatus(memberId, status);
      setUsers(users.map((user) => (user._id === memberId ? updated : user)));
      sweetTopSmallSuccessAlert("Saved", 900);
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err);
    }
  };

  return (
    <>
      <h1 className="page-title">
        Users <span className="count">{users.length}</span>
      </h1>

      {users.length === 0 ? (
        <Box className="no-data">No users yet</Box>
      ) : (
        <Box className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Points</th>
                <th>Joined</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user._id}>
                  <td>
                    <Box className="cell-media">
                      <img src={memberImageUrl(user)} alt="" />
                      <div>
                        <b>{user.memberNick}</b>
                        <small>{user.memberPhone}</small>
                      </div>
                    </Box>
                  </td>
                  <td>{user.memberPoints}</td>
                  <td>{dayjs(user.createdAt).format("DD MMM YYYY")}</td>
                  <td>
                    <select
                      className="admin-input small"
                      aria-label={`Status of ${user.memberNick}`}
                      value={user.memberStatus}
                      onChange={(e) =>
                        statusHandler(user._id, e.target.value as MemberStatus)
                      }
                    >
                      {Object.values(MemberStatus).map((status) => (
                        <option key={status} value={status}>
                          {statusLabel[status]}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Box>
      )}
    </>
  );
}
