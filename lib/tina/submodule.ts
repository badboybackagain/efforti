import { client } from "@/tina/__generated__/client";

export const SUBMODULE_QUERY = `query Submodule($collection: String!, $relativePath: String!) {
  document(collection: $collection, relativePath: $relativePath) {
    ... on AiDashboardSubmodules {
      heroSection { heading gradientHeading description microDescription centerImage leftImage rightImage extremeLeftImage extremeRightImage }
      problemSection { heading gradientHeading problemPointers }
      whoExperiences { title description image }
      solutions { title desc borderImage borderClass imageLight imageDark }
      howWorks
      outcomesPointers { text delay }
      statPointers { delay text value suffix }
    }
    ... on AccessControlSubmodules {
      heroSection { heading gradientHeading description microDescription centerImage leftImage rightImage extremeLeftImage extremeRightImage }
      problemSection { heading gradientHeading problemPointers }
      whoExperiences { title description image }
      solutions { title desc borderImage borderClass imageLight imageDark }
      howWorks
      outcomesPointers { text delay }
      statPointers { delay text value suffix }
    }
    ... on AiConversationHubSubmodules {
      heroSection { heading gradientHeading description microDescription centerImage leftImage rightImage extremeLeftImage extremeRightImage }
      problemSection { heading gradientHeading problemPointers }
      whoExperiences { title description image }
      solutions { title desc borderImage borderClass imageLight imageDark }
      howWorks
      outcomesPointers { text delay }
      statPointers { delay text value suffix }
    }
    ... on AiWorkengineSubmodules {
      heroSection { heading gradientHeading description microDescription centerImage leftImage rightImage extremeLeftImage extremeRightImage }
      problemSection { heading gradientHeading problemPointers }
      whoExperiences { title description image }
      solutions { title desc borderImage borderClass imageLight imageDark }
      howWorks
      outcomesPointers { text delay }
      statPointers { delay text value suffix }
    }
    ... on AiLeadershipLayerSubmodules {
      heroSection { heading gradientHeading description microDescription centerImage leftImage rightImage extremeLeftImage extremeRightImage }
      problemSection { heading gradientHeading problemPointers }
      whoExperiences { title description image }
      solutions { title desc borderImage borderClass imageLight imageDark }
      howWorks
      outcomesPointers { text delay }
      statPointers { delay text value suffix }
    }
    ... on KnowledgehubSubmodules {
      heroSection { heading gradientHeading description microDescription centerImage leftImage rightImage extremeLeftImage extremeRightImage }
      problemSection { heading gradientHeading problemPointers }
      whoExperiences { title description image }
      solutions { title desc borderImage borderClass imageLight imageDark }
      howWorks
      outcomesPointers { text delay }
      statPointers { delay text value suffix }
    }
  }
}`;

export async function getSubmoduleData(
  collection: string,
  relativePath: string,
) {
  const variables = { collection, relativePath };
  const { data, query } = await client.request({
    query: SUBMODULE_QUERY,
    variables,
  }, {});

  return { data, query, variables };
}
