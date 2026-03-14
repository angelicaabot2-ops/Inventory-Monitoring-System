function NotificationMessage({ notification }) {
  if (!notification.message) {
    return null
  }

  return (
    <div className={`notification ${notification.type}`}>
      <span>{notification.message}</span>
    </div>
  )
}

export default NotificationMessage
