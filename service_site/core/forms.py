# ==========================================================
# IMPORTS
# ==========================================================

from django import forms
from django.core.exceptions import ValidationError

from .models import (
    Order,
    OrderFile,
    Ticket,
    TicketReply,
    TicketAttachment,
    ContactMessage,
    JobApplication,
    Project,
    ProjectTask,
    SupportTicket,
    VersionHistory,
    Contract,
    Report,
    ProjectProgress,
    Timeline,
    Review,
)


# ==========================================================
# COMMON STYLES
# ==========================================================

FORM_CONTROL_CLASS = "form-control"


def add_form_control_classes(form):

    for field in form.fields.values():

        existing_class = field.widget.attrs.get(
            "class",
            ""
        )

        field.widget.attrs["class"] = (
            f"{existing_class} {FORM_CONTROL_CLASS}"
        ).strip()


# ==========================================================
# ORDER FORM
# ==========================================================

class OrderForm(forms.ModelForm):

    class Meta:

        model = Order

        fields = [
            "service",
            "name",
            "phone",
            "email",
            "title",
            "description",
            "attachment",
        ]

        widgets = {

            "service": forms.Select(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                }
            ),

            "name": forms.TextInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "placeholder": "نام و نام خانوادگی",
                }
            ),

            "phone": forms.TextInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "placeholder": "09123456789",
                    "dir": "ltr",
                }
            ),

            "email": forms.EmailInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "placeholder": "example@email.com",
                    "dir": "ltr",
                }
            ),

            "title": forms.TextInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "placeholder": "عنوان پروژه",
                }
            ),

            "description": forms.Textarea(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "rows": 6,
                    "placeholder": "توضیحات کامل پروژه را بنویسید...",
                }
            ),

            "attachment": forms.ClearableFileInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                }
            ),
        }

        labels = {

            "service": "سرویس موردنظر",

            "name": "نام و نام خانوادگی",

            "phone": "شماره موبایل",

            "email": "ایمیل",

            "title": "عنوان پروژه",

            "description": "توضیحات پروژه",

            "attachment": "فایل پیوست",
        }


    def __init__(self, *args, **kwargs):

        super().__init__(*args, **kwargs)

        self.fields["service"].required = False

        self.fields["email"].required = False

        self.fields["attachment"].required = False


# ==========================================================
# ORDER FILE FORM
# ==========================================================

class OrderFileForm(forms.ModelForm):

    class Meta:

        model = OrderFile

        fields = [
            "file",
            "title",
            "file_type",
            "description",
            "is_public",
        ]

        widgets = {

            "file": forms.ClearableFileInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                }
            ),

            "title": forms.TextInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "placeholder": "عنوان فایل",
                }
            ),

            "file_type": forms.Select(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                }
            ),

            "description": forms.Textarea(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "rows": 4,
                }
            ),

            "is_public": forms.CheckboxInput(
                attrs={
                    "class": "form-check-input",
                }
            ),
        }


# ==========================================================
# TICKET FORM
# ==========================================================

class TicketForm(forms.ModelForm):

    class Meta:

        model = Ticket

        fields = [
            "order",
            "subject",
            "message",
            "category",
            "priority",
            "attachment",
        ]

        widgets = {

            "order": forms.Select(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                }
            ),

            "subject": forms.TextInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "placeholder": "موضوع تیکت",
                }
            ),

            "message": forms.Textarea(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "rows": 7,
                    "placeholder": "پیام خود را بنویسید...",
                }
            ),

            "category": forms.Select(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                }
            ),

            "priority": forms.Select(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                }
            ),

            "attachment": forms.ClearableFileInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                }
            ),
        }

        labels = {

            "order": "سفارش مرتبط",

            "subject": "موضوع",

            "message": "پیام",

            "category": "دسته‌بندی",

            "priority": "اولویت",

            "attachment": "فایل پیوست",
        }


    def __init__(self, *args, **kwargs):

        super().__init__(*args, **kwargs)

        self.fields["order"].required = False

        self.fields["attachment"].required = False


# ==========================================================
# TICKET REPLY FORM
# ==========================================================

class TicketReplyForm(forms.ModelForm):

    class Meta:

        model = TicketReply

        fields = [
            "message",
        ]

        widgets = {

            "message": forms.Textarea(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "rows": 6,
                    "placeholder": "پاسخ خود را بنویسید...",
                }
            ),
        }

        labels = {

            "message": "پاسخ",
        }


# ==========================================================
# TICKET ATTACHMENT FORM
# ==========================================================

class TicketAttachmentForm(forms.ModelForm):

    class Meta:

        model = TicketAttachment

        fields = [
            "file",
            "title",
        ]

        widgets = {

            "file": forms.ClearableFileInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                }
            ),

            "title": forms.TextInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "placeholder": "عنوان فایل",
                }
            ),
        }


# ==========================================================
# SUPPORT TICKET FORM
# ==========================================================

class SupportTicketForm(forms.ModelForm):

    class Meta:

        model = SupportTicket

        fields = [
            "subject",
            "message",
            "priority",
            "attachment",
        ]

        widgets = {

            "subject": forms.TextInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "placeholder": "موضوع",
                }
            ),

            "message": forms.Textarea(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "rows": 7,
                    "placeholder": "مشکل یا درخواست خود را توضیح دهید...",
                }
            ),

            "priority": forms.Select(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                }
            ),

            "attachment": forms.ClearableFileInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                }
            ),
        }

        labels = {

            "subject": "موضوع",

            "message": "پیام",

            "priority": "اولویت",

            "attachment": "فایل پیوست",
        }


    def __init__(self, *args, **kwargs):

        super().__init__(*args, **kwargs)

        self.fields["attachment"].required = False


# ==========================================================
# CONTACT FORM
# ==========================================================

class ContactMessageForm(forms.ModelForm):

    class Meta:

        model = ContactMessage

        fields = [
            "name",
            "email",
            "phone",
            "subject",
            "message",
        ]

        widgets = {

            "name": forms.TextInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "placeholder": "نام و نام خانوادگی",
                }
            ),

            "email": forms.EmailInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "placeholder": "example@email.com",
                    "dir": "ltr",
                }
            ),

            "phone": forms.TextInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "placeholder": "09123456789",
                    "dir": "ltr",
                }
            ),

            "subject": forms.TextInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "placeholder": "موضوع پیام",
                }
            ),

            "message": forms.Textarea(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "rows": 6,
                    "placeholder": "پیام خود را بنویسید...",
                }
            ),
        }

        labels = {

            "name": "نام",

            "email": "ایمیل",

            "phone": "شماره موبایل",

            "subject": "موضوع",

            "message": "پیام",
        }


    def __init__(self, *args, **kwargs):

        super().__init__(*args, **kwargs)

        self.fields["phone"].required = False


# ==========================================================
# JOB APPLICATION FORM
# ==========================================================

class JobApplicationForm(forms.ModelForm):

    class Meta:

        model = JobApplication

        fields = [
            "full_name",
            "email",
            "phone",
            "position",
            "skills",
            "portfolio",
            "experience",
            "resume",
            "message",
        ]

        widgets = {

            "full_name": forms.TextInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "placeholder": "نام و نام خانوادگی",
                }
            ),

            "email": forms.EmailInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "placeholder": "example@email.com",
                    "dir": "ltr",
                }
            ),

            "phone": forms.TextInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "placeholder": "شماره تماس",
                    "dir": "ltr",
                }
            ),

            "position": forms.TextInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "placeholder": "مثلاً Frontend Developer",
                }
            ),

            "skills": forms.Textarea(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "rows": 4,
                    "placeholder": "مهارت‌های خود را بنویسید...",
                }
            ),

            "portfolio": forms.URLInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "placeholder": "https://example.com",
                    "dir": "ltr",
                }
            ),

            "experience": forms.Textarea(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "rows": 5,
                    "placeholder": "تجربه کاری...",
                }
            ),

            "resume": forms.ClearableFileInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                }
            ),

            "message": forms.Textarea(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "rows": 5,
                    "placeholder": "توضیحات بیشتر...",
                }
            ),
        }


    def __init__(self, *args, **kwargs):

        super().__init__(*args, **kwargs)

        self.fields["phone"].required = False

        self.fields["skills"].required = False

        self.fields["portfolio"].required = False

        self.fields["experience"].required = False

        self.fields["resume"].required = False

        self.fields["message"].required = False


# ==========================================================
# REVIEW FORM
# ==========================================================

class ReviewForm(forms.ModelForm):

    class Meta:

        model = Review

        fields = [
            "name",
            "title",
            "comment",
            "company",
            "avatar",
            "rating",
        ]

        widgets = {

            "name": forms.TextInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "placeholder": "نام شما",
                }
            ),

            "title": forms.TextInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "placeholder": "عنوان نظر",
                }
            ),

            "comment": forms.Textarea(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "rows": 5,
                    "placeholder": "نظر شما درباره خدمات Nexora Web...",
                }
            ),

            "company": forms.TextInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "placeholder": "نام شرکت",
                }
            ),

            "avatar": forms.ClearableFileInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                }
            ),

            "rating": forms.Select(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                }
            ),
        }


    def __init__(self, *args, **kwargs):

        super().__init__(*args, **kwargs)

        self.fields["title"].required = False

        self.fields["company"].required = False

        self.fields["avatar"].required = False


# ==========================================================
# PROJECT FORM
# ==========================================================

class ProjectForm(forms.ModelForm):

    class Meta:

        model = Project

        fields = [
            "title",
            "slug",
            "description",
            "client_name",
            "status",
            "start_date",
            "end_date",
            "image",
        ]

        widgets = {

            "title": forms.TextInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                }
            ),

            "slug": forms.TextInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "dir": "ltr",
                }
            ),

            "description": forms.Textarea(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "rows": 7,
                }
            ),

            "client_name": forms.TextInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                }
            ),

            "status": forms.Select(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                }
            ),

            "start_date": forms.DateInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "type": "date",
                }
            ),

            "end_date": forms.DateInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "type": "date",
                }
            ),

            "image": forms.ClearableFileInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                }
            ),
        }


# ==========================================================
# PROJECT TASK FORM
# ==========================================================

class ProjectTaskForm(forms.ModelForm):

    class Meta:

        model = ProjectTask

        fields = [
            "title",
            "description",
            "assigned_to",
            "deadline",
            "status",
        ]

        widgets = {

            "title": forms.TextInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                }
            ),

            "description": forms.Textarea(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "rows": 5,
                }
            ),

            "assigned_to": forms.Select(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                }
            ),

            "deadline": forms.DateInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "type": "date",
                }
            ),

            "status": forms.TextInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                }
            ),
        }


# ==========================================================
# VERSION HISTORY FORM
# ==========================================================

class VersionHistoryForm(forms.ModelForm):

    class Meta:

        model = VersionHistory

        fields = [
            "project",
            "version",
            "changes",
        ]

        widgets = {

            "project": forms.Select(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                }
            ),

            "version": forms.TextInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "placeholder": "1.0.0",
                    "dir": "ltr",
                }
            ),

            "changes": forms.Textarea(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "rows": 6,
                }
            ),
        }


# ==========================================================
# CONTRACT FORM
# ==========================================================

class ContractForm(forms.ModelForm):

    class Meta:

        model = Contract

        fields = [
            "project",
            "title",
            "client_name",
            "description",
            "amount",
            "status",
            "start_date",
            "end_date",
        ]

        widgets = {

            "project": forms.Select(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                }
            ),

            "title": forms.TextInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                }
            ),

            "client_name": forms.TextInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                }
            ),

            "description": forms.Textarea(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "rows": 6,
                }
            ),

            "amount": forms.NumberInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "min": 0,
                }
            ),

            "status": forms.Select(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                }
            ),

            "start_date": forms.DateInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "type": "date",
                }
            ),

            "end_date": forms.DateInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "type": "date",
                }
            ),
        }


# ==========================================================
# REPORT FORM
# ==========================================================

class ReportForm(forms.ModelForm):

    class Meta:

        model = Report

        fields = [
            "title",
            "description",
            "report_type",
            "project",
            "file",
        ]

        widgets = {

            "title": forms.TextInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                }
            ),

            "description": forms.Textarea(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "rows": 6,
                }
            ),

            "report_type": forms.Select(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                }
            ),

            "project": forms.Select(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                }
            ),

            "file": forms.ClearableFileInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                }
            ),
        }


    def __init__(self, *args, **kwargs):

        super().__init__(*args, **kwargs)

        self.fields["project"].required = False

        self.fields["file"].required = False


# ==========================================================
# PROJECT PROGRESS FORM
# ==========================================================

class ProjectProgressForm(forms.ModelForm):

    class Meta:

        model = ProjectProgress

        fields = [
            "project",
            "title",
            "description",
            "progress",
            "percentage",
            "note",
        ]

        widgets = {

            "project": forms.Select(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                }
            ),

            "title": forms.TextInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                }
            ),

            "description": forms.Textarea(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "rows": 4,
                }
            ),

            "progress": forms.NumberInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "min": 0,
                    "max": 100,
                }
            ),

            "percentage": forms.NumberInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "min": 0,
                    "max": 100,
                }
            ),

            "note": forms.Textarea(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "rows": 4,
                }
            ),
        }


    def clean_progress(self):

        progress = self.cleaned_data.get("progress")

        if progress is not None and progress > 100:

            raise ValidationError(
                "درصد پیشرفت نمی‌تواند بیشتر از ۱۰۰ باشد."
            )

        return progress


    def clean_percentage(self):

        percentage = self.cleaned_data.get("percentage")

        if percentage is not None and percentage > 100:

            raise ValidationError(
                "درصد پیشرفت نمی‌تواند بیشتر از ۱۰۰ باشد."
            )

        return percentage


# ==========================================================
# TIMELINE FORM
# ==========================================================

class TimelineForm(forms.ModelForm):

    class Meta:

        model = Timeline

        fields = [
            "title",
            "description",
            "status",
            "event_date",
        ]

        widgets = {

            "title": forms.TextInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "placeholder": "عنوان رویداد",
                }
            ),

            "description": forms.Textarea(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "rows": 5,
                }
            ),

            "status": forms.Select(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                }
            ),

            "event_date": forms.DateTimeInput(
                attrs={
                    "class": FORM_CONTROL_CLASS,
                    "type": "datetime-local",
                }
            ),
        }


# ==========================================================
# FILE VALIDATION HELPERS
# ==========================================================

def validate_uploaded_file_size(file):

    max_size = 20 * 1024 * 1024

    if file and file.size > max_size:

        raise ValidationError(
            "حجم فایل نمی‌تواند بیشتر از 20 مگابایت باشد."
        )


# ==========================================================
# EXTRA FILE VALIDATION
# ==========================================================

class SecureFileMixin:

    def clean(self):

        cleaned_data = super().clean()

        file_fields = [
            "attachment",
            "file",
            "resume",
        ]

        for field_name in file_fields:

            uploaded_file = cleaned_data.get(field_name)

            if uploaded_file:

                validate_uploaded_file_size(
                    uploaded_file
                )

        return cleaned_data


# ==========================================================
# SECURE FORMS
# ==========================================================

class SecureOrderForm(
    SecureFileMixin,
    OrderForm
):
    pass


class SecureTicketForm(
    SecureFileMixin,
    TicketForm
):
    pass


class SecureSupportTicketForm(
    SecureFileMixin,
    SupportTicketForm
):
    pass


class SecureJobApplicationForm(
    SecureFileMixin,
    JobApplicationForm
):
    pass


class SecureOrderFileForm(
    SecureFileMixin,
    OrderFileForm
):
    pass


class SecureTicketAttachmentForm(
    SecureFileMixin,
    TicketAttachmentForm
):
    pass


class SecureReportForm(
    SecureFileMixin,
    ReportForm
):
    pass