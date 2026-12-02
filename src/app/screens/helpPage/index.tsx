import { SyntheticEvent, useState } from "react";
import { Box, Container, Stack, Tab, Tabs } from "@mui/material";
import TabContext from "@mui/lab/TabContext";
import TermsPage from "./TermsPage";
import FaqPage from "./FaqPage";
import ContactPage from "./ContactPage";
import "../../../css/help.css";

export default function HelpPage() {
  const [value, setValue] = useState("1");

  /** HANDLERS **/
  const handleChange = (_e: SyntheticEvent, newValue: string) => setValue(newValue);

  return (
    <div className="help-page">
      <Container className="help-container">
        <Box className="page-eyebrow">Support</Box>
        <Box className="page-title">Help center</Box>
        <TabContext value={value}>
          <Box className="help-nav-frame">
            <Tabs value={value} onChange={handleChange} className="table_list">
              <Tab label="Terms" value="1" />
              <Tab label="FAQ" value="2" />
              <Tab label="Contact" value="3" />
            </Tabs>
          </Box>

          <Stack className="help-main-content">
            <TermsPage />
            <FaqPage />
            <ContactPage />
          </Stack>
        </TabContext>
      </Container>
    </div>
  );
}
