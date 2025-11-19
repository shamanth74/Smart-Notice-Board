# Testing Instructions for Home Page and NoticeCard

## Prerequisites

1. **Backend must be running:**
   ```bash
   cd backend
   npm run dev
   ```
   Backend should be running on `http://localhost:5000`

2. **Database must be seeded:**
   ```bash
   cd backend
   npm run seed
   ```
   This creates sample notices (pinned, active, expired, etc.)

3. **Frontend dependencies installed:**
   ```bash
   cd frontend
   npm install
   ```

## Running the Frontend

```bash
cd frontend
npm run dev
```

The app will be available at `http://localhost:5173`

## Test Scenarios

### 1. Basic Display Test

**Steps:**
1. Navigate to `http://localhost:5173/`
2. Verify the page loads without errors
3. Check that notices are displayed in a grid layout

**Expected Results:**
- Page title "Smart Notice Board" is visible
- Active notices are displayed in cards
- Pinned notices appear first (with yellow border/background)
- Each notice shows title, dates, and description

### 2. Pinned Notices Priority Test

**Steps:**
1. View the home page
2. Check the order of notices

**Expected Results:**
- Pinned notices appear at the top
- Pinned notices have a yellow border and "PINNED" badge
- Unpinned notices appear after pinned ones

### 3. Search Functionality Test

**Steps:**
1. Type a search query in the search box (e.g., "Welcome")
2. Verify results update in real-time
3. Try searching for text in descriptions
4. Clear the search box

**Expected Results:**
- Search filters notices by title and description
- Results update as you type
- Empty search shows all notices
- "No notices found" message appears if no matches

### 4. Pagination Test

**Steps:**
1. Ensure you have more than 6 notices (default items per page)
2. Navigate to page 2 using "Next" button
3. Navigate back using "Previous" button
4. Try clicking "Previous" on page 1 (should be disabled)
5. Try clicking "Next" on last page (should be disabled)

**Expected Results:**
- Pagination controls appear when there are more than 6 notices
- Page number updates correctly
- Buttons are disabled at boundaries
- Page scrolls to top when changing pages

### 5. NoticeCard - Read More Modal Test

**Steps:**
1. Find a notice with a long description (>150 characters)
2. Click the "Read More" button
3. Verify modal opens
4. Check that full description is displayed
5. Check date formatting in modal
6. Click "Close" button or click outside modal

**Expected Results:**
- "Read More" button appears only for long descriptions
- Modal displays full notice content
- Dates are formatted as "MMM D, YYYY at h:mm A"
- Modal closes on button click or outside click
- Pinned status is shown in modal

### 6. Date Formatting Test

**Steps:**
1. Check date display on notice cards
2. Check dates in modal
3. Verify notices with no end date show "Ongoing"

**Expected Results:**
- Dates formatted as "MMM D, YYYY" on cards
- Dates formatted as "MMM D, YYYY at h:mm A" in modal
- Notices without endDate show "Ongoing" in green

### 7. Empty State Test

**Steps:**
1. Search for a term that doesn't match any notice
2. Verify empty state message

**Expected Results:**
- "No notices found matching your search" message appears
- Card with message is centered

### 8. Loading State Test

**Steps:**
1. Open browser DevTools → Network tab
2. Set throttling to "Slow 3G"
3. Refresh the page
4. Observe loading state

**Expected Results:**
- "Loading notices..." message appears
- No errors during loading

### 9. Error Handling Test

**Steps:**
1. Stop the backend server
2. Refresh the frontend page
3. Verify error message appears

**Expected Results:**
- Error card is displayed
- "Try Again" button is available
- Error message is user-friendly

### 10. Responsive Design Test

**Steps:**
1. Resize browser window to mobile size (< 768px)
2. Resize to tablet size (768px - 1024px)
3. Resize to desktop size (> 1024px)

**Expected Results:**
- Mobile: 1 column layout
- Tablet: 2 column layout
- Desktop: 3 column layout
- All elements remain readable and functional

## Manual Test Checklist

- [ ] Page loads without errors
- [ ] Notices are fetched and displayed
- [ ] Pinned notices appear first
- [ ] Search filters notices correctly
- [ ] Pagination works (if >6 notices)
- [ ] "Read More" modal opens and closes
- [ ] Dates are formatted correctly
- [ ] Empty state shows when no results
- [ ] Loading state appears during fetch
- [ ] Error state shows on API failure
- [ ] Responsive design works on all screen sizes
- [ ] No console errors

## Browser Compatibility

Test in:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Common Issues and Solutions

### Issue: Notices not loading
**Solution:** 
- Check backend is running on port 5000
- Check browser console for CORS errors
- Verify API URL in `.env` file

### Issue: Search not working
**Solution:**
- Check that notices are loaded first
- Verify search input is updating state

### Issue: Modal not opening
**Solution:**
- Check browser console for errors
- Verify Dialog component is imported correctly

### Issue: Dates showing incorrectly
**Solution:**
- Verify dayjs is installed: `npm install dayjs`
- Check date format in API response

## API Endpoint Verification

Verify backend endpoint is working:
```bash
curl http://localhost:5000/api/notices?page=1&limit=10
```

Should return JSON with notices array and pagination object.

