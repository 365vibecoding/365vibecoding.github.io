import styled from 'styled-components';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import 'github-markdown-css/github-markdown.css';
/**
 * GitHub 마크다운 스타일을 적용한 Styled Component
 * 다크모드 대응을 위해 미디어 쿼리나 데이터 속성을 활용할 수 있습니다.
 */
const StyledMarkdown = styled.div`
  margin: 0 auto;
  padding: 20px;
  /* @media (max-width: 767px) {
    padding: 15px;
  } */
  background-color: transparent; 
`;
interface MarkdownViewerProps {
  content: string;
}
export default function GithubMarkdownViewer({ content }:MarkdownViewerProps){
  return (
    <StyledMarkdown className="markdown-body">
      <ReactMarkdown remarkPlugins={[remarkGfm]}
        components={{
          img: ({node, ...props}) => (
            <img
              {...props}
              style={{ width: "380px", height: "auto" }}
            />
          )
        }}
      >
        {content}
      </ReactMarkdown>
    </StyledMarkdown>
  );
};
