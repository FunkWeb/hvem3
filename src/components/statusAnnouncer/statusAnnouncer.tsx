type StatusAnnouncerProps = {
    message: string;
}

//the function renders a visually hidden message that screen readers announce when the content on screen changes
export function StatusAnnouncer({ message }: StatusAnnouncerProps) {
  
    return (
        <div role="status" className="visually-hidden">{ message }</div>
    );
}